# Abilis Health

Built out (December 2026), forked from the Simpra build. Case-manager training for Abilis Health's 2027 Benefits Hub workflows (effective January 1, 2027; plan codes H2400-001 and H2400-002; Kentucky and Tennessee). This folder holds what differs from the generic training in `/shared/`:

- `index.html` + `Begin-Training.html` - Abilis Health's own login gate and hub
  (login: `casemanager` / `ABILIStraining2026`; SHA-256 hashes in `index.html`)
- `module-2-signing-in/` - email address/password + verification-code sign-in at
  abilishealthbenefits.thehelperbees.com/login
- `module-3` to `module-5`, `module-7` - five benefit tiles (Over the Counter, Personal Care Items,
  Transportation, Companion Care, Grocery). Referral workflows are Companion Care (Companion-4 hr,
  quantity 1 = 50 four-hour visits / 200 hours a year, SSBCI-gated, no rollover) and Transportation
  (24 trips a year, round-trip and one-way, with Service Questions in Module 4 Step 5).
  THB tester member: Member Test2 / TEST222.
- `module-6-managing-exceptions/` - Abilis Health Zendesk: abilis-thb.zendesk.com
  (log a ticket first; email the THB Account Coordinator only if urgent)
- `library.html` + `resources/` - Abilis Health job aids and Case Manager FAQ

Module 1 (`shared/module-1-why-benefits-hub/`) is reused as-is; the hub links to it with `?partner=abilis-health`.

Source: Abilis Health 2027 case-manager training handoff (intake LA-2026-11-16-1100) plus tester screenshots.

## Notes
- Narration: 89 clips in `assets/audio/` folders, all ElevenLabs V4 (20 reused from Aetna's V4 recordings in Modules 2, 3 and 6; the rest recorded for Abilis Health).
- Not taught by design: transportation mileage rule; invoicing math.
- Training course URL is not published in the tracker yet.
