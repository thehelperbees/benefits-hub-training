# Simpra

Built out (October 2026), forked from the Alignment build (single benefit, points-based). This folder holds what
differs from the generic training in `/shared/`:

- `index.html` + `Begin-Training.html` - Simpra's own login gate and hub
  (login: `casemanager` / `SIMPRAtraining2026`; SHA-256 hashes in `index.html`)
- `module-2-signing-in/` - username/password + verification-code sign-in at
  simprabenefits.thehelperbees.com/login
- `module-3` to `module-5`, `module-7` - Simpra's single "Companion Care" benefit tile
  covering Companion Care and Virtual Companion; visits (1 point = 1 visit, 2-hour max per visit);
  allotment 30 (ISNP) / 25 (DSNP, IESNP); THB tester member (Test Member1)
- `module-6-managing-exceptions/` - Simpra Zendesk: thbsimpra-advantage.zendesk.com
- `library.html` + `resources/` - Simpra job aids and Case Manager FAQ

Module 1 (`shared/module-1-why-benefits-hub/`) is reused as-is.

Source: Training & Quality request LA-2026-10-06-1073 (Simpra 2027) plus tester screenshots.

## Still to do
- Narration: `assets/audio/` folders are empty; scripts to be written and recorded
  (the Play button hides itself when a clip is missing)
- Recapture benefit-tile.png on a tester with no pending referral so it matches Module 4/5 numbers
- Confirm Companion Care service-task list and Source value (placeholders in Modules 5 and 7)

## Update 2026-11-10
- Module 4: change-service-address callout moved to the start of Add Referral; "(edit)" removed from checkout; quantity guidance reworded (request visits up front, split across Companion Care / Virtual Companion).
- Module 7 quiz/story and the Adding a Referral job aid, FAQ, and Quick Tips PDFs updated to match.
- Narration clips to re-record: M4 04_step1_added, 05_step2, 07_step2_selected, 08_step2_altaddr, 09_step3, 10_step3_added, 13_step4_summary.

## Update 2026-11-30
- Module 4: Companion Care shows Simpra's new required first Service Question ("What is the maximum authorized visit frequency for this referral? ..."), live 12/8 for new referrals only. Example answer: "Maximum 1 visit in any 21-day period, for the duration of this referral." Case managers are told not to enter "bi-weekly" or preferred dates there. The Module 4 Service Questions image is a real UAT screenshot showing the question.
- Virtual Companion shows only the quantity-confirm question until Angela Thornton confirms whether the new question applies.
- Service IDs and Companion Care description updated from the latest screenshots.
- FAQ and Adding a Referral job aid rebuilt.
- Narration clip 07_step2_selected (Module 4) changed and needs re-recording; existing audio plays the previous wording until replaced.
- Test member switched from "Test Member1" to "Test5 Member" (member # TEST555, DOB 1/5/1960, GOODWATER AL 35072) using the latest UAT screenshots: new landing page and benefit tile images (Effective 11/23/2026, Expires 12/31/2027, plan code 003, 25 visits), Service IDs 25740/25741, and dates in built screens moved to match. Module 3 clip 08_practice_search needs re-recording with the new name.
