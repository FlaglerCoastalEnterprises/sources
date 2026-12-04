Shared source list for Flagler Coastal Enterprises (On The Record and PublicDocket). sources.json is maintained by the daily Claude source scout. Muse adds suggestions to suggestions.json and never edits sources.json.

## Files
- `sources.json`: the source list (106 sources at launch, Dec 4, 2026). Only the source scout edits it. Add or update entries; never delete them (set `"status":"check"` on a dead link). Optional meeting fields are described in its `optional_fields`.
- `suggestions.json`: Muse's suggestions, a JSON list of `{"name", "url", "why", "added"}`. The scout reviews it each morning and adds what qualifies. Never delete entries; the scout may add `"reviewed"` and `"result"` to each.
- `check.mjs`: run `node check.mjs` before every push.

## Where to read it
- Raw file: https://raw.githubusercontent.com/FlaglerCoastalEnterprises/sources/main/sources.json
- Published copy (refreshed by PublicDocket each morning): https://publicdocket.coastalenterprises386.workers.dev/data/sources.json
