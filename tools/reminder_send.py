#!/usr/bin/env python3
"""Daily Word 7 pm reminder. Runs once a day (early UTC) from GitHub Actions.
For every rite and language it sends one push, to readers tagged with that rite and language,
delivered at 7 pm in each reader's own time zone, about the next day: feast or day, and the Gospel.
MODE=now sends at once (test). MODE=dry prints what would be sent. Never prints the key."""
import json, os, glob, re, uuid, urllib.request, datetime
APP = "b1d4a524-e854-4f4d-8dbb-87196b8a20ef"
KEY = os.environ.get("ONESIGNAL_API_KEY", "")
MODE = os.environ.get("MODE", "evening")
L = {"en":("Tomorrow","Gospel"),"ml":("നാളെ","സുവിശേഷം"),"ta":("நாளை","நற்செய்தி"),"hi":("कल","सुसमाचार"),
     "te":("రేపు","సువార్త"),"kn":("ನಾಳೆ","ಶುಭಸಂದೇಶ"),"de":("Morgen","Evangelium"),"it":("Domani","Vangelo"),
     "es":("Mañana","Evangelio"),"pt":("Amanhã","Evangelho"),"fr":("Demain","Évangile"),"tl":("Bukas","Ebanghelyo"),
     "sw":("Kesho","Injili"),"pl":("Jutro","Ewangelia")}
today = datetime.datetime.utcnow().date()
target = (today + datetime.timedelta(days=1)).isoformat()
sent = skipped = failed = 0
for f in sorted(glob.glob("data/rem-*-*.json")):
    m = re.match(r"rem-([a-z]+)-([a-z]+)\.json$", os.path.basename(f))
    if not m: continue
    rite, lang = m.groups()
    v = json.load(open(f, encoding="utf-8")).get(target)
    if not v or not v[0]:
        skipped += 1; continue
    t, g = L.get(lang, L["en"])
    body = t + ": " + v[0] + (("\n" + g + ": " + v[1]) if len(v) > 1 and v[1] else "")
    msg = {"app_id": APP, "target_channel": "push",
           "filters": [{"field":"tag","key":"rite","relation":"=","value":rite},{"operator":"AND"},
                       {"field":"tag","key":"lang","relation":"=","value":lang}],
           "headings": {"en": "Daily Word"}, "contents": {"en": body},
           "web_url": "https://dailywordreflections.org/?d=%s&r=%s&l=%s" % (target, rite, lang),
           "chrome_web_icon": "https://dailywordreflections.org/icon-192.png",
           "firefox_icon": "https://dailywordreflections.org/icon-192.png",
           "ttl": 6 * 3600,
           "idempotency_key": str(uuid.uuid5(uuid.NAMESPACE_URL, "dw-rem-%s-%s-%s-%s" % (MODE, target, rite, lang)))}
    if MODE != "now":
        msg["delayed_option"] = "timezone"; msg["delivery_time_of_day"] = "7:00PM"
    if MODE == "dry" or not KEY:
        print("DRY", rite, lang, body.replace("\n", " | ")); continue
    req = urllib.request.Request("https://api.onesignal.com/notifications?c=push", data=json.dumps(msg).encode(),
        headers={"Content-Type": "application/json; charset=utf-8", "Authorization": "Key " + KEY})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            res = json.loads(r.read().decode() or "{}")
        print("OK", rite, lang, "errors" if res.get("errors") else "", res.get("errors") or "")
        sent += 1
    except Exception as e:
        failed += 1
        print("FAIL", rite, lang, getattr(e, "code", ""), (getattr(e, "read", lambda: b"")() or b"")[:300])
print("date", target, "mode", MODE, "sent", sent, "skipped", skipped, "failed", failed)
