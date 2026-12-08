# N224LW Flight Desk

Pilot's desk for N224LW (Cirrus SR22T): checklists, weight & balance, fuel and oil log, approach simulator and
airplane numbers. Open it on a phone or iPad and use **Share → Add to Home Screen**; after the first visit it works offline.

- Live weather (METAR/TAF, AIRMET/SIGMET, winds aloft, icing, area picture, plates, nearest airport, traffic) is fetched
  by the page itself; aviationweather.gov, the FAA plate index and ADS-B traffic go through a small relay
  (Cloudflare Worker) because those sites don't allow browser pages to read them directly.
- Airport and plate lists come from data/ (OurAirports, public domain; FAA d-TPP), rebuilt every 28-day chart cycle.
- Logs and settings stay on the device (browser storage). **Not for navigation.**

Build 2026-12-08b.
