// Secret mixed into IP hashes. Without IP_HASH_SALT it is derived from the database address, which is secret too,
// so a hash is never a plain hash of the IP address.
import { createHash } from 'node:crypto'
import { dbUrl } from './db'

export const ipSalt = (): string => process.env.IP_HASH_SALT || createHash('sha256').update(`ip-salt|${dbUrl() ?? ''}`).digest('hex')
