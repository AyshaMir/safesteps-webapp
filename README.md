# safesteps-webapp


- `client/` — Frontend of the project. Contains the React app and everything the user sees and interacts with.
- `server/` — Backend of the project. Handles APIs, application logic, authentication, and communication with the database.

## Running it locally

```sh
# once per clone: strips AI attribution from commit messages (see AGENTS.md)
git config core.hooksPath .githooks

# API on :5000
cd server
cp .env.example .env        # fill in MONGO_URI, JWT_SECRET, ADMIN_*
npm install
npm run seed:admin          # first admin account from ADMIN_* in .env
                            # (if that email already signed up: npm run seed:admin -- --promote-existing)
npm run seed:checklist      # kit checklist master list
npm run dev

# React app on :5173 (second terminal)
cd client
cp .env.example .env
npm install
npm run dev
```

Plan and screens: [`docs/PLAN.md`](docs/PLAN.md), [`docs/SCREENS.md`](docs/SCREENS.md). Using an AI assistant? Read [`AGENTS.md`](AGENTS.md) first.

## Illustrated disaster guidance

Emergency Mode uses branching steps from the published earthquake, fire, heavy rainfall and heatwave guides. The 42 bundled WebP illustrations are precached by the production service worker. The original PNGs total 53.49 MiB and the WebPs total 1.01 MiB, a reduction of approximately 98.1%.

An initial online visit lets the service worker download the application and prefetch published guide data. Later visits can open cached guides and their illustrations offline. Public guide requests try the network first and fall back to cached data if needed. Reopen a guide online to retrieve the latest published steps.

Use a production build with `npm --prefix client run preview` to test service worker behavior.

## Illustrated medical guidance

SafeSteps supports eight emergency categories across nine guides. The four medical categories are severe bleeding, burns, choking and fainting. Choking opens separate adult and infant guides. Emergency Mode and the admin preview use the same illustration component.

The medical source inventory contains 38 step PNGs and seven overview PNGs (25,929,003 bytes total). The 24 selected step PNGs were converted from 10,117,163 bytes to 331,172 bytes of WebP, a 96.73% reduction. The originals stay in `docs/illustrations/`. Workbox precaches the 24 medical images alongside the 42 disaster images. The guides reuse these 66 illustrations across 107 of 132 steps. Guide data becomes available offline after a successful online load and prefetch.

### Medical content and artwork review

- **Severe bleeding.** Replaced the sequence that stacked soaked cloth with sustained pressure over the original dressing. Added an embedded-object route and trained commercial-tourniquet escalation for continuing life-threatening limb bleeding. Scenes B1, B2, B3 and B7 are used. B1 illustrates the question about ongoing limb bleeding. B4 depicts stacking, B5 and B8 need a clearer technique view, and B6 depicts a bandaging step outside the emergency flow. [Red Cross bleeding care](https://www.redcross.org/take-a-class/resources/learn-first-aid/bleeding-life-threatening-external) · [Red Cross tourniquet instructions](https://www.redcross.org/take-a-class/resources/articles/how-to-apply-a-tourniquet)
- **Burns.** Added separate electrical and chemical routes and an early emergency call for serious thermal burns. Thermal burns retain 20-minute cooling. Chemical irrigation follows the NHS guidance of about an hour or dispatcher instructions. U1–U4, U6 and U8 are used. U5 could be read as wrapping the limb, U7 shows a shorter timer, and U9 shows the burn already covered at the call step. [NHS burns and scalds](https://www.nhs.uk/conditions/burns-and-scalds/) · [NHS chemical burns](https://www.nhs.uk/conditions/acid-and-chemical-burns/) · [Red Cross electrical-burn care](https://www.redcross.org/take-a-class/resources/learn-first-aid/burns)
- **Adult choking.** Effective coughing leads to observation. Severe obstruction leads to a call and up to five back blows, followed by thrusts only if needed. Separate chest thrusts cover pregnancy or inability to reach around the abdomen. A1–A5 are used. A6 only shows the standard abdominal-thrust cycle. A7 was withheld pending CPR hand-position review. [Red Cross adult choking](https://www.redcross.org/take-a-class/resources/learn-first-aid/adult-child-choking)
- **Infant choking.** The 2025 AHA/AAP protocol uses the heel of one hand for chest thrusts. Calling, clearing checks and CPR account for a lone rescuer. Scenes 1–3 and 6 are used. Scenes 4 and 5 depict the older technique. Scene 6 illustrates placing the infant on a firm surface and calling for help. The CPR screen is text-only. [2025 AHA/AAP pediatric basic life support](https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/pediatric-basic-life-support) · [MedlinePlus infant choking](https://medlineplus.gov/ency/article/000048.htm)
- **Fainting.** Separated self-help from checking responsiveness and normal breathing in someone who has fainted. Added the injury qualification for recovery positioning and a direct emergency call and CPR route. F1, F2, F3, F5 and F6 are used. F3 appears after the breathing and responsiveness checks, where the text qualifies when to raise the legs. F4 depicts optional actions that could distract from assessment, F7 is unnecessary in the emergency flow, and F8 omits the spinal injury qualification. [NHS fainting](https://www.nhs.uk/symptoms/fainting/) · [Red Cross unresponsive and breathing care](https://www.redcross.org/take-a-class/resources/learn-first-aid/unresponsive-and-breathing-person)

All seven overview images remain in the source directories. The bleeding, burns and choking overviews show excluded steps or older techniques. The fainting overview uses small embedded text and combines actions with different alertness requirements. Use the existing Learn text for the broader overview.

### Validation and synchronization

Run the dry runs from the repository root to check local guide data and image paths.

```powershell
npm --prefix server run sync:disaster-steps -- --dry-run
npm --prefix server run sync:medical-steps -- --dry-run
npm --prefix server run sync:emergency-steps -- --dry-run
```

Use a read-only preview to confirm the database name, selected records, changed emergency step indices and affected Learn fields. Select the disaster, medical or combined scope.

```powershell
npm --prefix server run sync:disaster-steps -- --preview
npm --prefix server run sync:medical-steps -- --preview
npm --prefix server run sync:emergency-steps -- --preview
```

Medical and combined scopes sync the ten Learn safety corrections for severe bleeding, burns and infant choking. Each correction matches one original or already-corrected item by exact text inside its section, so unrelated edits and reordered items are preserved. Missing, edited or ambiguous target items block the selected scope. Review the flagged items and rerun preview before applying.

After confirming the target, reviewing the preview and deploying the frontend with the WebPs, run the apply command for the selected scope.

```powershell
npm --prefix server run sync:disaster-steps -- --apply
npm --prefix server run sync:medical-steps -- --apply
npm --prefix server run sync:emergency-steps -- --apply
```

Apply recomputes and validates the plan inside a single MongoDB transaction. It replaces the selected emergency step arrays and updates only the matching Learn items. Publication status, other guide fields and existing records are preserved. Repeat runs skip items and arrays that already match. Apply requires a transaction-capable replica set or sharded cluster. If the commit result is uncertain, rerun preview to inspect the current state.
