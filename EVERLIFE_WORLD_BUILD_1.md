# EverLife world system · Build 1

The New Life picker uses the birth year to list available countries, territories, regions, and cities. Changing the year keeps the selected city when that city is still available. Otherwise the picker chooses a valid birthplace and shows a message. Random birth years can be selected within each of the three supported year ranges.

## What to try

- Choose **1800 → United States → Northwest Territory → Cincinnati**. Ohio is a state in the 1803 list.
- Choose **1945** as the birth year. Save it and start a life. The timeline starts in 1945.
- Choose **1990 → Soviet Union → Russia · Moscow area → Moscow** and age once. The ticker reports the dissolution of the Soviet Union, the life timeline records the local change, and the profile shows Russia as the current country and the Soviet Union as the birthplace. Emigration destinations update with the year.
- In a modern U.S. life, choose Portland in Maine or Oregon. The two entries keep their own state identity and use the existing state-tax calculation.
- With **Visit a Country** available through its existing content pack, open the destination list before and after a historical change. Trips preserve your home address.

## Coverage and conventions

- The historical birth catalog before 1980 is curated. It includes the United States, Canadian regions, Britain, France, Japan, Germany from unification, and Russia and Soviet-era locations. Germany and some other countries use representative cities in this build. The modern picker keeps the wider game catalog, with regional lists expanded for the covered countries.
- The game resolves changes by calendar year. It applies transitions when the relevant year begins in the simulation. Historical territorial coverage is selective. Dates for U.S. admission and Canadian Confederation use government sources. The first build uses some period-neutral icons and the game's existing financial, military, and travel rules.
- Birthplace is a snapshot. Current political labels come from the calendar and your current location. Existing saves can keep their native country and city fields. The domestic state ID is supplied to the existing U.S. tax engine. Historical currency tables, additional territorial changes, and new military careers can build on the calendar in a later release.
- Emigration, Visit a Country, the native ticker, and the optional Lux news archive use the world catalog. News about a known border change will also appear in the character journal when it affects their home.

## Reference sources

- [Tennessee statehood](https://www.senate.gov/states/TN/timeline.htm), [Ohio statehood](https://www.senate.gov/states/OH/timeline.htm), and [California statehood](https://www.senate.gov/states/CA/timeline.shtml).
- [Canadian Confederation and expansion](https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/discover-canada/read-online/canadas-history.html) and [historical Canadian boundaries](https://www.canada.ca/en/canadian-heritage/services/historical-boundaries-canada.html).
- [Founding of the Soviet Union](https://blogs.loc.gov/law/2013/01/treaty-on-the-creation-of-the-soviet-union-signed-sealed-and-delivered/) and [its dissolution](https://history.state.gov/milestones/1989-1992/collapse-soviet-union).
- [German reunification](https://www.bundesregierung.de/breg-de/schwerpunkte/deutsche-einheit/die-einheit-ist-wirklichkeit-432814).
- The U.S. city and state icon data uses the existing `unsorted/us-states.js` included in this EverLife build.
