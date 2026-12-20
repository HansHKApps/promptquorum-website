import json, re, os, sys, math, urllib.request, urllib.parse, datetime as dt
START = sys.argv[1] if len(sys.argv) > 1 else "2026-12-11"
start = int(dt.datetime.strptime(START, "%Y-%m-%d").replace(tzinfo=dt.timezone.utc).timestamp() * 1000)
end = int(dt.datetime.now(dt.timezone.utc).timestamp() * 1000)
key = os.environ.get("UMAMI_API_KEY"); wid = os.environ.get("UMAMI_WEBSITE_ID", "1a0d1160-11ea-4882-a110-90fd9e5ebb75")
if not key and os.path.exists("UmamiKeys.env.md"):
    t = open("UmamiKeys.env.md").read()
    m = re.search(r'UMAMI_API_KEY\s*[=:]\s*[`"\']?([A-Za-z0-9_.\-]+)', t)
    key = m.group(1) if m else None
    m = re.search(r'([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})', t)
    if m: wid = m.group(1)
if not key: sys.exit("No API key: run this inside the umami-access folder, or export UMAMI_API_KEY first.")
def get(ev, prop):
    q = urllib.parse.urlencode({"startAt": start, "endAt": end, "eventName": ev, "propertyName": prop})
    r = urllib.request.Request(f"https://api.umami.is/v1/websites/{wid}/event-data/values?{q}", headers={"x-umami-api-key": key, "accept": "application/json"})
    return {x["value"]: x["total"] for x in json.load(urllib.request.urlopen(r))}
def wil(k, n):
    if n == 0: return 0, 0
    p = k / n; z = 1.96; d = 1 + z * z / n; c = (p + z * z / (2 * n)) / d
    h = z * math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d
    return c - h, c + h
res = {}
for prop in ("test_arm", "text_variant"):
    v, c = get("aff_banner_view", prop), get("aff_banner_click", prop)
    res[prop] = {a: (v.get(a, 0), c.get(a, 0)) for a in sorted(set(v) | set(c))}
cv, cc = res["test_arm"].get("C", (0, 0)); cr = cc / cv if cv else None
print(f"Banner text/position test, from {START} to now (UTC). Consent-gated events only.")
for prop in ("test_arm", "text_variant"):
    print(f"\nBy {prop}\n{'arm':8}{'views':>8}{'clicks':>8}{'rate %':>8}  95% range      vs C")
    for a, (n, k) in res[prop].items():
        lo, hi = wil(k, n); r = k / n if n else 0
        vs = f"x{r / cr:.2f}" if cr and n else "-"
        print(f"{a:8}{n:8}{k:8}{100 * r:8.2f}  {100 * lo:5.2f}-{100 * hi:5.2f}  {vs:>8}")
print("\nT1-T4: read the text_variant table. C and P1: read the test_arm table. 'none' = no text shown or page not in the test.")
