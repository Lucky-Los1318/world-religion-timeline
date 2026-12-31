import json, urllib.parse, urllib.request
SPARQL = "SELECT ?item ?itemLabel ?role ?start ?end WHERE { VALUES (?q ?role) { (wd:Q19546 'Pope') (wd:Q11696 'US President') } ?item p:P39 ?st. ?st ps:P39 ?q; pq:P580 ?start. OPTIONAL { ?st pq:P582 ?end. } SERVICE wikibase:label { bd:serviceParam wikibase:language 'en'. } } LIMIT 600"
url = "https://" + "query." + "wikidata.org" + "/sparql?" + urllib.parse.urlencode({"query": SPARQL, "format": "json"})
req = urllib.request.Request(url, headers={"User-Agent": "world-religion-timeline/1.0"})
rows = json.loads(urllib.request.urlopen(req, timeout=60).read())["results"]["bindings"]
out = [{"id": r["item"]["value"].rsplit("/", 1)[-1], "year": int(r["start"]["value"][:4]), "endYear": int(r["end"]["value"][:4]) if "end" in r else 2026, "displayDate": r["start"]["value"][:4], "category": "Ruler", "tradition": r["role"]["value"], "region": "Global", "title": r["itemLabel"]["value"], "summary": r["role"]["value"]} for r in rows if r.get("start", {}).get("value", "")[:4].lstrip("-").isdigit()]
open("wikidata_entries.json", "w").write(json.dumps(out))
