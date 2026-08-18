# Simulation THP

Static browser-based THP and salary structure simulator.

## Features

- Local login gate with browser `localStorage` session.
- Division Complexity Index (DCI) scoring and multiplier.
- Global salary parameters for Minimal THP, Maksimal THP, Gapok Min/Max, progression, overlap, and ceiling.
- Fixed allowance simulation: structural, tenure, and family allowance.
- Payroll simulation table for THP, Gapok, and Tunjangan Min/Mid/Max.
- Local reset button to clear saved browser memory.

## Access

Open `index.html` in a browser.

Credentials are stored as SHA-256 hashes in the static JS file. This is only obfuscation for a static app, not server-grade authentication.

## Tech

- HTML
- Tailwind CDN
- Vanilla JavaScript
- MicroModal CDN
- Browser `localStorage`
