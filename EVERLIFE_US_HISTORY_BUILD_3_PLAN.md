# Build 3 proposal — An American life through history

**Player promise.** A child born in Illinois in 1840 can hear about California gold, reach adulthood before the Civil War, receive a draft notice if eligible, and live with the household and career consequences afterward. A Californian shopkeeper, a parent who stays home, and a serving soldier should experience those years differently.

## 1. Gold, migration, and livelihoods

The family-tree generator already names the California Gold Rush, dates it to 1848–1855, and associates it with Sacramento in scripts/core/27-family-tree-data.js. Promote that dated record to a shared source used by both the family-tree stories and the living character. Expand the world catalog so characters can travel to California in 1848–49 before it becomes a state in 1850. Keep the U.S. territorial change and Indigenous communities visible in the writing.

Show the 1848 discovery as news. In 1849, offer a concrete decision where the player lives. A distant household can save for a journey, finance one relative, or stay put. A resident can prospect, supply miners through an existing business, or keep their regular work. Show the fare, supplies and household cash left before confirming. Stage the outcome over travel, arrival and the next season. Earnings, illness, a failed claim or a thriving shop should affect the existing wallet, health, work and family relationships. Children experience the household decision through their parents.

[National Park Service — California Trail history](https://www.nps.gov/cali/learn/historyculture/index.htm)

## 2. Civil War, Reconstruction, and the household

Extend the existing Civil War draft function in scripts/core/04-my-job-and-military.js. It already distinguishes Union and Confederate eligibility, offers service and exemption choices, and remembers the last draft year. Audit how it determines the side from a saved state, what happens in border states, and when each age rule, exemption and fee actually applied. Cover secession, wartime disruption, emancipation and Reconstruction with regional and family context. Avoid inferring a character’s legal status from their avatar.

Offer voluntary service separately. For eligible civilians, make registration, selection, reporting and an accepted exemption distinct outcomes. A selected player can actually enter the existing military job. A player already serving should receive service news. Families can receive letters, take work, support a returning relative or move. Record one service history with enlistment or induction date, time away, discharge, and return to civilian work.

[National Archives — Civil War enrollments and exemptions](https://www.archives.gov/publications/prologue/1994/winter/civil-war-draft-records.html)

## 3. The world wars and twentieth-century civilian life

unsorted/ww.js already has U.S. WWI and WWII draft windows, age checks, exemption status and a call to mil1800Join. Keep that entry point. Check that its old-era gate works for both historical birth years and characters who age into a war. Separate the worldwide outbreak, U.S. registration, U.S. entry and an individual’s selection. In WWII, this lets a character register during the 1940 peacetime draft before their household hears the 1941 news of U.S. entry. A notice should explain why the character is eligible and what reporting will mean for their job and family.

Build a short set of service and home-front stories around the existing job. A deployed character can write home or seek medical support. At home, a relative may take a defense job, manage shortages, or save for the returning household member. After discharge, offer an eligible veteran a choice between returning to work and pursuing education through the existing school system. Add Depression-era job loss or relief work as a bridge between the wars. For a later-century finish, reuse the same service record for Korea and Vietnam, add period-specific eligibility, and end compulsory induction in the all-volunteer era. Registration alone must never assign a military job.

[National Archives — Selective Service records](https://www.archives.gov/st-louis/selective-service) · [Selective Service — historical induction statistics](https://www.sss.gov/history-and-records/induction-statistics/)

## How the four references fit

| Reference | What to reuse in EverLife |
| --- | --- |
| World & Wars | Its named conflicts, home-front letters, family service, dated orders and service diary. Read the year and birthplace from EverLife. Let the native world calendar own historical outcomes. |
| Pushups Military Expansion, both supplied versions | These overlap in service-year processing, draft handling, awards and family updates. Compare individual features between versions. Adapt service records, recovery and return-home events once. One existing military job should own pay, rank and discharge. |
| War & Diplomacy | Use its concepts of war exhaustion, diplomatic news and veteran legacies to change civilian opportunities. Its fictional faction timeline would conflict with the historical calendar. |

## Integration and playtest gates

- Use one historical-event key per event and life. Keep a separate record per conflict for registration, selection and service. Yearly aging, weekly rollover, pending popups and reloading a save must resolve a decision only once.
- Resolve eligibility from residence, calendar year, age, existing service and the rules for the particular conflict. Preserve birthplace after a move. Confirm state and territory mappings before applying regional restrictions.
- Run four playable saves through the same timeline: an eligible civilian, an existing service member, a child, and a household outside the affected jurisdiction. Include a character who emigrates and another who returns home after service.
- Compare 1849 versus 1850 California, Union versus Confederate draft start years, 1914 versus 1917 U.S. service, and 1940 registration versus wartime deployment. Confirm no duplicate jobs, paychecks, popups, or service years when both mod references are present. Test legacy saves with no service record, reload during an offer, discharge, and the following civilian year.

**Recommended order:** playtest the Gold Rush and Civil War with one family first, then carry the same event and service model into the twentieth century. This document describes proposed gameplay.
