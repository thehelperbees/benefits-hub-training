# Imperial Health

Built December 15, 2026, forked from the Abilis Health build. Case-manager training for Imperial Health's 2027 Benefits Hub workflow (go-live January 1, 2027; plan codes H5496-005 and H5496-017). This folder holds what differs from the other partner folders.

- `index.html` + `Begin-Training.html` - Imperial Health's own login gate and hub
  (login: `casemanager` / `IMPERIALtraining2026`; SHA-256 hashes in `index.html`)
- `module-2-signing-in/` - Imperial Benefits Hub sign-in:
  imperialbenefits.thehelperbees.com/login
- `module-3-finding-your-member/`, `module-4-managing-a-referral/`, `module-6-knowledge-check/` - one benefit tile,
  In Home Support, with two separate services: Personal Care (ID 32948) and Companion Care (ID 32949),
  30 hours each per plan year, no rollover. THB tester member: Hank Example / ICA970006.
- `module-5-managing-exceptions/` - Imperial Health Zendesk: thbimperial-health.zendesk.com
- `library.html` + `resources/` - Imperial Health job aids and Case Manager FAQ

Imperial case managers do not submit referrals in Benefits Hub (Chani, Dec 14), so this folder has no
"adding a referral" module or job aid. The Helper Bees creates the referrals; case managers find the member,
read the referral, add notes and review encounters. Course is Module 1 (shared) plus modules 2 to 6.

Module 1 (`shared/module-1-why-benefits-hub/`) is reused as-is; the hub links to it with `?partner=imperial-health`.

Not taught as settled (open with Imperial): visit minimum / deduction increment, mileage, final caregiver-preference wording, quantity configuration.

Narration: all 69 clips installed (Aetna V4, Abilis Health V4 and clips recorded for Imperial).
