"""Add one GPS position from the phone (GPSLogger -> repository_dispatch).

Two files are updated:
- status.json: the live position, rounded to 2 decimals (about 1 km). Skipped when we
  have not moved 1 km and the last position is under 2.5 hours old. Only the newest 20
  automatic positions are kept; manual check-ins are never removed here.
- track.json: the whole recorded trip, rounded to 3 decimals (about 100 m). Points within
  8 km of the public route start (so the neighbourhood of home) are never stored. A point is skipped
  when it is under 300 m from the previous one, so a parked phone adds nothing.
Prints "changed" or "unchanged" as the last line.
"""
import json, math, os
from datetime import datetime, timedelta, timezone

now = datetime.now(timezone.utc)
START = (-25.8782, 28.169)


def num(v):
    # GPSLogger may send numbers or strings, and with a South African locale a comma decimal ("-25,84")
    try:
        return float(str(v).strip().replace(",", "."))
    except (TypeError, ValueError):
        return None


def hav(a, b):
    r = math.radians
    x = math.sin(r(b[0] - a[0]) / 2) ** 2 + math.cos(r(a[0])) * math.cos(r(b[0])) * math.sin(r(b[1] - a[1]) / 2) ** 2
    return 12742 * math.asin(math.sqrt(x))


def ts(c):
    try:
        return datetime.fromisoformat(str(c.get("t")).replace("Z", "+00:00"))
    except ValueError:
        return datetime.min.replace(tzinfo=timezone.utc)


def update_status(iso, t, lat, lon):
    with open("status.json", encoding="utf-8") as f:
        d = json.load(f)
    cs = d.get("checkins") if isinstance(d.get("checkins"), list) else []
    lat, lon = round(lat, 2), round(lon, 2)
    if any(c.get("t") == iso for c in cs):
        print("status: already have", iso); return False
    prev = sorted((c for c in cs if isinstance(c.get("lat"), (int, float)) and ts(c) <= t), key=ts, reverse=True)
    if prev and hav((prev[0]["lat"], prev[0]["lon"]), (lat, lon)) < 1 and t - ts(prev[0]) < timedelta(hours=2.5):
        print("status: not moved since", prev[0]["t"]); return False
    cs.append({"t": iso, "lat": lat, "lon": lon, "auto": True, "src": "gps"})
    cs.sort(key=ts, reverse=True)
    d["checkins"] = sorted([c for c in cs if not c.get("auto")][:150] + [c for c in cs if c.get("auto")][:20], key=ts, reverse=True)
    d["updated"] = now.strftime("%Y-%m-%dT%H:%M:%S.000Z")
    with open("status.json", "w", encoding="utf-8", newline="\n") as f:
        f.write(json.dumps(d, indent=1) + "\n")
    print("status: added", iso); return True


def update_track(iso, lat, lon):
    # Never store the neighbourhood of home: skip everything within 8 km of the public route start
    # (the first point of the trimmed Day 1 track, itself about 4.5 km from home)
    if hav(START, (lat, lon)) < 8:
        print("track: near the start, not stored"); return False
    try:
        with open("track.json", encoding="utf-8") as f:
            tr = json.load(f)
    except FileNotFoundError:
        tr = {}
    pts = tr.get("points") if isinstance(tr.get("points"), list) else []
    if any(p[0] == iso for p in pts):
        print("track: already have", iso); return False
    p = [iso, round(lat, 3), round(lon, 3)]
    before = [q for q in pts if q[0] < iso]
    if before and hav((before[-1][1], before[-1][2]), (p[1], p[2])) < 0.3:
        print("track: under 300 m from the last point"); return False
    pts.append(p)
    pts.sort(key=lambda q: q[0])
    with open("track.json", "w", encoding="utf-8", newline="\n") as f:
        f.write('{"points": [\n' + ",\n".join(json.dumps(q) for q in pts) + "\n]}\n")
    print("track: added", iso, "now", len(pts), "points"); return True


def main():
    p = json.loads(os.environ.get("PAYLOAD") or "{}")
    lat, lon = num(p.get("lat")), num(p.get("lon"))
    if lat is None or lon is None or not (-36 <= lat <= -21 and 15 <= lon <= 34):
        print("Ignored: position missing or outside South Africa:", p.get("lat"), p.get("lon"))
        return False
    t = now
    try:
        s = str(p.get("t", "")).replace("Z", "+00:00")
        if s:
            t2 = datetime.fromisoformat(s)
            if t2.tzinfo is None:
                t2 = t2.replace(tzinfo=timezone.utc)
            if now - timedelta(days=3) < t2 <= now + timedelta(minutes=10):
                t = t2  # keep the phone's time, so late (queued) positions land in the right place
    except ValueError:
        pass
    iso = t.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    a = update_status(iso, t, lat, lon)
    b = update_track(iso, lat, lon)
    return a or b


print("changed" if main() else "unchanged")
