# Research & Innovation

EverLife's research expansion has four parts.

| Part | Contents | Status |
| --- | --- | --- |
| 1. Astronomy | One investigation with independent and university routes, telescope and observatory access, evidence and publishing choices, citations, scholarly reputation, press, and a later grant or invitation. The hub also opens the existing Workshop and lists completed inventions. | Implemented |
| 2. Inventions and applied science | Adds prototype trials, sponsor deals, retesting and licensing inside the existing Workshop. Radiant Heat Meter, Modular Workbench and Colorfast Label Ink join the catalog. Adds research projects in physics, engineering and chemistry. Tested designs use the existing patent, royalty, factory and inheritance records. | Implemented |
| 3. Research careers and computing | Adds project stories in biology, medicine and computer science. Research roles use the base game's interview, paycheck and promotion system. Adds a desktop utility, a community website and a mobile app with releases, customer feedback, maintenance, pricing and company sales. | Implemented |
| 4. Recognition and legacy | Adds youth projects, science exhibitions, teacher mentorship, rivals who revisit published work, scientific medals, the Nobel Prize, career milestones, and inheritable research archives. | Implemented |

## Play Part 1

Open **Occupation → Public Service → Research & Innovation → Astronomy** at age 12 or older. At school or college, use **School → Public Service**. The independent path has a free loaner route. College students, graduates, qualifying researchers, and invited adult collaborators can use the university route. The route can change during the project. Advance a week or age normally when the project is waiting, then return to the Astronomy screen to make the next decision. After publishing, check the project again in later years for citations and correspondence.

## Integration

- `unsorted/everlife-research.js` owns project decisions and uses `state.everlifeResearch`, created only when a project begins. The existing save writer stores it with the rest of the life. It uses the existing Fame service for press and keeps scholarly reputation separate.
- `scripts/core/03-jobs-and-hiring.js` registers the Research & Innovation row. `unsorted/everlife-occupation-hub.js` places it under Public Service and restores that group when Back is pressed. Historical lives reach the existing Inventing menu in the hub. `scripts/core/17-businesses-and-inventing.js` carries the return destination through Workshop actions.
- `unsorted/week.js` signals a successfully advanced week. The annual hook reads the same game calendar, so week 52 and the following age-up share a boundary. Milestones come with a timeline reminder. The player opens the decision from the project menu whenever ready.
- `game.html` loads the module and updates the related asset versions.

## Play Parts 2 and 3

- **Inventing.** Tinker with a testable invention until the prototype is ready. Choose volunteers, a paid independent review, or a manufacturer's trial. Reliability and a sponsor relationship affect licensing offers. Licensing pays an advance and trades away a share of annual royalties. You can also patent normally, sell outright, or build a factory from the patent screen.
- **Research careers.** Start a field project through Research & Innovation, then advance time between decisions. Education, a lab job, mentors and related patents can improve eligibility or evidence. A private report earns sponsor money. Credible papers build scholarly reputation and citation history, improve your research job performance, and qualify you for promotions.
- **Software Studio.** Start with a desktop utility in 1990, a community website in 1995 or a mobile app in 2008. A project can begin as a teenager, with company ownership and launch available at 18. Free products gain customers while costing money to operate. Paid and subscription products feed the native company's accounts. The studio can hire managers, raise money, pay dividends or be sold through Business Empire.

## Parts 2 and 3 implementation

- `unsorted/everlife-workshop.js` adds prototype trials to the native Inventing system in `scripts/core/17-businesses-and-inventing.js`. Patents stay in the current save and inheritance format with optional license and reliability information.
- `unsorted/everlife-research-fields.js` adds field projects, publications, and career requirements. `unsorted/jobs.js` and the existing job scripts handle hiring and promotions. Older eras use the historical wage scale.
- `unsorted/everlife-software.js` supplies product metrics. `unsorted/bizempire.js` owns company profit, debt, taxes, dividends and sale. Software accounts settle once per in-game year when Age advances.

## Play Part 4

- **Youth Science Club** opens through School at ages 6–17. Pick a project, work with a teacher or classmate, and defend your evidence at the exhibition. Recognition and a later junior workshop can give research bonuses in adulthood.
- **Research Correspondence** brings back older publications. Share your notes, work with a rival team, or stand by the original findings. Independent review can confirm a paper, narrow its claims, or force you to withdraw it.
- **Honors & Milestones** records a first publication, a lab directorship, and founding a software company alongside scientific and invention medals. The simulated Nobel Prize can be awarded from 1901 for a lasting, independently confirmed discovery. A public announcement opens ceremony choices. [Nobel Prize history](https://data.nobelprize.org/specification/2.0/)
- **Family Research Archive** follows a child when you use the game's existing heir continuation. It records public papers, honors, inventions, products, and unfinished notebooks. Heirs can choose one research field to build on. Their new work and reputation are tracked in their own record. Existing property and patent inheritance rules handle asset ownership.

## Part 4 implementation

- `unsorted/everlife-youth-science.js` handles school projects and evidence bonuses. The native school and college menus link to the new screens.
- `unsorted/everlife-research-legacy.js` handles independent reviews, honors, and archival snapshots. The existing save and heir flow carries the archive alongside the estate. Research decisions and dates are stored through `state.everlifeResearch`.

## Part 1 verification

Browser checks covered both entry routes, shared credit, a route change, weak evidence leading to a retraction, Fame from an interview, a later grant, and the research ledger. A full browser reload restored a manuscript still in review. The tests also covered the week 52 boundary, an older save shape with a patent paying royalties in 1900, and menu fit at 390px. Syntax and asset checks passed. Existing translation dictionary errors were reproduced separately from the research code.

## Parts 2 and 3 verification

Browser checks covered a sponsored prototype, a repair and retest, a licensed patent paying royalties, and building its factory. The career checks used the native interview and promotion paths and confirmed that research credit and a sponsor-only report appear in Contributions. All three product types launched, including a free site with operating costs and a subscription app. The software checks covered a customer event, a shipped update, single annual accounting, and restoring the sale and product history from a save. Part 1 passed its regression checks again. The browser reported the same existing translation dictionary errors.

## Part 4 verification

Browser checks covered Public Service navigation from Occupation, School, college, and the classic school dialog. Tests also covered an 1800s school exhibition, a youth mentor and research bonus, a later replication, a withdrawal, the simulated Nobel year gate and prize payout, and the ceremony's effect on Fame. Continuing as an heir completed a real page reload and retained the family research archive alongside the existing inherited patent. The heir used an unfinished notebook to publish a new paper and earn the second-generation milestone. Parts 1–3 passed their regression checks. The same pre-existing translation dictionary errors appeared during browser testing.

## Expanded study and invention catalogs

- Each of the seven fields has eight investigations, including the original astronomy investigation. You can publish multiple papers in the same field over one life. The field menu shows current, available, and completed studies. Different fields can have studies under way at the same time, with one active investigation per field.
- Studies unlock by calendar year. Each has its own question, observation plan, evidence problem, sponsor, and publication title. Contributions, citations, correspondence, and family archives track the individual projects. Research Correspondence collects letters when several papers generate them together.
- The invention catalog adds 90 projects, from a pocket spring scale in the 1800s to a swappable service-robot joint in 2030. The Workshop shows up to four offers, with the selection fixed during the current year. Age up to see a refreshed shortlist. Finishing an idea immediately fills the vacancy when another eligible idea is available. **Resume Ongoing Projects** keeps your unfinished work available after it rotates off the board.
- Add studies in `unsorted/everlife-research-catalog.js`. Each entry includes an identifier, the first playable year, a project title, a paper title, and the story choices. Add inventions in `unsorted/everlife-invention-catalog.js`, under their starting and ending years. Use a new identifier for a new entry. Existing identifiers connect active projects and patents to saves.

The calendar checks found four eligible unresolved offers for a fresh Workshop in every year from 1800 through 2120. Browser tests covered an 1800s and a 2030 shortlist, resuming a draft outside the current offers, licensing a new invention, refilling a slot, finishing an older save's Physics project, then publishing another Physics paper and restoring both. The earlier expansion regression checks also passed. The existing translation dictionary errors still appeared at startup.

## Awards presentation and collection

- **Assets → Awards** reads the active life’s existing research honors, acting trophies, music awards, basketball season honors, recorded combat titles, military medals, and school science wins. The career menus and research ledger still use their original records.
- The new award cards use prize-specific artwork and display real award names where the existing honor and the game year have a close match. [Artwork sources and licenses](unsorted/awards/ART-CREDITS.md) document the individual assets and illustrations.
- A new major win has a brief gold reveal. **Replay Celebration**, on a major research award, runs that reveal again from the collection. The existing eligibility, rolls, prize amounts, Fame, and ceremony options determine what the player earns.
- The presentation lives in `unsorted/everlife-awards.js` and `style/everlife-awards.css`. Career and research features pass the result of the existing award calculations to the shared presentation, while the shelf reads the same records from the current save.
