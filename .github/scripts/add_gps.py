"""Add one GPS position from the phone (GPSLogger -> repository_dispatch) to status.json.

Positions are rounded to 2 decimals (about 1 km). A position is skipped when we
have not moved 1 km since the last one and that one is under 2.5 hours old, so
a parked phone doesn't make a commit every 30 minutes. Only the newest 20
automatic positions are kept; manual check-ins are never removed here.
Prints "changed" or "unchanged" as the last line.
"""
import json, math, os, sys
from datetime import datetime, timedelta, timezone

p = json.loads(os.environ.get("PAYLOAD") or "{}")
now = datetime.now(timezone.utc)

def num(v):
    # GPSLogger may send numbers or strings, and with a South African locale a comma decimal ("-25,84")
    try:
        return float(str(v).strip().replace(",", "."))
    except (TypeError, ValueError):
        return None

lat, lon = num(p.get("lat")), num(p.get("lon"))
if lat is None or lon is None or not (-36 <= lat <= -21 and 15 <= lon <= 34):
    print("Ignored: position missing or outside South Africa:", p.get("lat"), p.get("lon"))
    print("unchanged"); sys.exit(0)

t = now
try:
    s = str(p.get("t", "")).replace("Z", "+00:00")
    if s:
        t2 = datetime.fromisoformat(s)
        if t2.tzinfo is None:
            t2 = t2.replace(tzinfo=timezone.utc)
        if now - timedelta(days=3) < t2 <= now + timedelta(minutes=10):
            t = t2  # keep the phone's time, so queued positions land in the right place
except ValueError:
    pass

lat, lon = round(lat, 2), round(lon, 2)
iso = t.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

with open("status.json", encoding="utf-8") as f:
    d = json.load(f)
cs = d.get("checkins") if isinstance(d.get("checkins"), list) else []

def ts(c):
    try:
        return datetime.fromisoformat(str(c.get("t")).replace("Z", "+00:00"))
    except ValueError:
        return datetime.min.replace(tzinfo=timezone.utc)

def hav(a, b):
    r = math.radians
    x = math.sin(r(b[0] - a[0]) / 2) ** 2 + math.cos(r(a[0])) * math.cos(r(b[0])) * math.sin(r(b[1] - a[1]) / 2) ** 2
    return 12742 * math.asin(math.sqrt(x))

if any(c.get("t") == iso for c in cs):
    print("Already have", iso); print("unchanged"); sys.exit(0)

prev = [c for c in cs if isinstance(c.get("lat"), (int, float)) and ts(c) <= t]
prev.sort(key=ts, reverse=True)
if prev and hav((prev[0]["lat"], prev[0]["lon"]), (lat, lon)) < 1 and t - ts(prev[0]) < timedelta(hours=2.5):
    print("Not moved since", prev[0]["t"]); print("unchanged"); sys.exit(0)

cs.append({"t": iso, "lat": lat, "lon": lon, "auto": True, "src": "gps"})
cs.sort(key=ts, reverse=True)
d["checkins"] = [c for c in cs if not c.get("auto")][:150] + [c for c in cs if c.get("auto")][:20]
d["checkins"].sort(key=ts, reverse=True)
d["updated"] = now.strftime("%Y-%m-%dT%H:%M:%S.000Z")
with open("status.json", "w", encoding="utf-8", newline="\n") as f:
    f.write(json.dumps(d, indent=1) + "\n")
print("Added", iso, lat, lon)
print("changed")
