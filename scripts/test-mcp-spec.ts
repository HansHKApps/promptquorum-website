// Run: npm run test:mcp-spec
// MCP 2026-07-28 compliance and legacy (initialize-era) regression checks
// against the real route handler, in process. No network; Redis is unconfigured
// locally, so counters and rate limiting fail open.
import { readFileSync } from 'node:fs'
import Ajv2020 from 'ajv/dist/2020'
import { Client, StreamableHTTPClientTransport } from '@modelcontextprotocol/client'
import { GET, POST } from '../src/app/api/mcp/route'

const URL_ = 'http://localhost/api/mcp'
let failures = 0
const check = (cond: unknown, msg: string) => { if (!cond) { failures++; console.error('FAIL', msg) } }
type Msg = { jsonrpc: string; id: number; method: string; params?: Record<string, any> }
const fixture = (n: string): Msg[] => JSON.parse(readFileSync(`scripts/fixtures/mcp-spec/${n}.json`, 'utf8'))

function modernHeaders(msg: Msg): Record<string, string> {
  const name = msg.params?.name ?? msg.params?.uri
  return { 'mcp-protocol-version': msg.params?._meta?.['io.modelcontextprotocol/protocolVersion'], 'mcp-method': msg.method, ...(name ? { 'mcp-name': name } : {}) }
}
async function send(msg: Msg, headers: Record<string, string> = {}) {
  const res = await POST(new Request(URL_, { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream', ...headers }, body: JSON.stringify(msg) }))
  const text = await res.text()
  return { status: res.status, headers: res.headers, body: JSON.parse(text.match(/data: (.*)/)?.[1] ?? text) }
}
const modern = (msg: Msg) => send(msg, modernHeaders(msg))
const M = fixture('modern')
const byMethod = (m: string) => structuredClone(M.find((x) => x.method === m)!)

// --- 2026-07-28 path ---
const TTL: Record<string, number> = { 'promptquorum://methodology': 86_400_000, 'promptquorum://categories': 900_000, 'promptquorum://app/ollama': 900_000 }
for (const msg of M) {
  const { status, body, headers } = await modern(msg)
  check(status === 200 && body.result?.resultType === 'complete', `modern ${msg.method}: ${status} ${JSON.stringify(body).slice(0, 200)}`)
  check(headers.get('cache-control') === 'no-store', `${msg.method}: HTTP must stay no-store`)
  if (msg.method === 'tools/call') continue
  const ttl = msg.method === 'resources/read' ? TTL[msg.params!.uri] : 3_600_000
  check(body.result?.ttlMs === ttl && body.result?.cacheScope === 'public', `${msg.method} ${msg.params?.uri ?? ''}: ttlMs=${body.result?.ttlMs} cacheScope=${body.result?.cacheScope}`)
}
const disc = (await modern(byMethod('server/discover'))).body.result
check(disc.supportedVersions[0] === '2026-07-28' && disc.supportedVersions.includes('2025-06-18'), `supportedVersions ${disc.supportedVersions}`)
for (const k of ['tools', 'resources', 'prompts']) check(disc.capabilities[k] && disc.capabilities[k].listChanged === false, `capability ${k}`)
check(Object.keys(disc.capabilities).sort().join() === 'prompts,resources,tools', `unexpected capabilities ${Object.keys(disc.capabilities)}`)
check(disc._meta?.['io.modelcontextprotocol/serverInfo']?.name === 'promptquorum', 'serverInfo _meta')

// deterministic order + JSON Schema 2020-12
const list1 = (await modern(byMethod('tools/list'))).body.result.tools
const list2 = (await modern(byMethod('tools/list'))).body.result.tools
check(JSON.stringify(list1) === JSON.stringify(list2), 'tools/list is not deterministic')
const ajv = new Ajv2020({ strict: false })
for (const t of list1) {
  check(t.inputSchema.$schema === 'https://json-schema.org/draft/2020-12/schema', `${t.name}: $schema`)
  try { ajv.compile(t.inputSchema) } catch (e) { check(false, `${t.name}: invalid schema ${(e as Error).message}`) }
}

// errors
for (const uri of ['promptquorum://does-not-exist', 'promptquorum://app/nope-xyz', 'promptquorum://article/local-llms/nope']) {
  const msg = byMethod('resources/read'); msg.params!.uri = uri
  check((await modern(msg)).body.error?.code === -32602, `unknown resource ${uri} must be -32602`)
}
const bad = byMethod('tools/list'); bad.params!._meta['io.modelcontextprotocol/protocolVersion'] = '1900-01-01'
const unsupported = await modern(bad)
check(unsupported.status === 400 && unsupported.body.error?.code === -32022 && unsupported.body.error.data.requested === '1900-01-01' && Array.isArray(unsupported.body.error.data.supported), 'UnsupportedProtocolVersionError')
const call = byMethod('tools/call')
for (const [label, h] of [
  ['wrong Mcp-Name', { ...modernHeaders(call), 'mcp-name': 'other' }],
  ['wrong Mcp-Method', { ...modernHeaders(call), 'mcp-method': 'tools/list' }],
  ['missing headers', {}],
] as const) {
  const r = await send(call, h as Record<string, string>)
  check(r.status === 400 && r.body.error?.code === -32020, `${label}: ${r.status} ${r.body.error?.code}`)
}
for (const method of ['ping', 'logging/setLevel']) {
  const r = await modern({ jsonrpc: '2.0', id: 1, method, params: { level: 'info', _meta: byMethod('tools/list').params!._meta } })
  check(r.status === 404 && r.body.error?.code === -32601, `modern ${method} must be 404/-32601: ${r.status}`)
}
const listen = await modern({ jsonrpc: '2.0', id: 1, method: 'subscriptions/listen', params: { notifications: { toolsListChanged: true }, _meta: byMethod('tools/list').params!._meta } })
check(listen.body.error, `subscriptions/listen must be refused without opening a stream: ${JSON.stringify(listen.body)}`)

// --- legacy path: no _meta, no Mcp-* headers ---
for (const msg of fixture('legacy')) {
  const { status, body } = await send(msg)
  check(status === 200 && body.result && !body.error, `legacy ${msg.method}: ${status} ${JSON.stringify(body).slice(0, 200)}`)
  check(body.result?.ttlMs === undefined && body.result?.resultType === undefined, `legacy ${msg.method} must not gain 2026 fields`)
}
check((await GET(new Request(URL_, { headers: { accept: 'text/event-stream' } }))).status === 405, 'GET must be 405')

// --- official TypeScript SDK client, both eras ---
for (const mode of [{ pin: '2026-07-28' }, 'auto', 'legacy'] as const) {
  const label = JSON.stringify(mode)
  const client = new Client({ name: 'spec-test', version: '0' }, { versionNegotiation: { mode } })
  const fetchImpl = async (url: string | URL, init?: RequestInit) => {
    const req = new Request(url, init)
    return req.method === 'GET' ? GET(req) : POST(req)
  }
  try {
    await client.connect(new StreamableHTTPClientTransport(new URL(URL_), { fetch: fetchImpl }))
    const version = client.getNegotiatedProtocolVersion()
    const { tools } = await client.listTools()
    const res = await client.callTool({ name: 'list_clusters', arguments: {} })
    const read = await client.readResource({ uri: 'promptquorum://methodology' })
    console.log(`client ${label}: era=${client.getProtocolEra()} version=${version} tools=${tools.length}`)
    check(mode === 'legacy' ? client.getProtocolEra() === 'legacy' : version === '2026-07-28', `client ${label}: negotiated ${version}`)
    check(tools.length === list1.length && !res.isError && read.contents.length === 1, `client ${label}: calls`)
    await client.close()
  } catch (e) {
    check(false, `client ${label}: ${(e as Error).message}`)
  }
}

console.log(`tools=${list1.length}`)
if (failures) { console.error(`${failures} failure(s)`); process.exit(1) }
console.log('MCP spec checks passed')
process.exit(0)
