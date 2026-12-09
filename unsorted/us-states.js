/*!
 * United States: 50 States & Cities  (NaBlooLife mod)
 *
 * For the United States only, the New Life "City" tab becomes "States & Cities":
 *   1. tap it and you get a list of all 50 states, each with its flag
 *   2. tap a state and you get that state's cities and towns (24+ each), same look as the country list
 *   3. tap a city and you are back on the New Life screen with that city picked
 *
 * Every city is also added to the game's own US city list, so it works everywhere the game
 * uses your city, and each one is registered with the game's tax engine so state taxes follow.
 * The state flags are simplified drawings made in code (the game ships no state flag images).
 */
(() => {
  "use strict";
  const ID = "us-states-and-cities";
  const VERSION = "1.0.0";

  /* ------------------------------------------------------------------------------------ *
   *  DATA
   * ------------------------------------------------------------------------------------ */
  const STATES = [
    ["AL", "Alabama", "Birmingham|Montgomery|Mobile|Huntsville|Tuscaloosa|Hoover|Dothan|Auburn|Decatur|Madison|Florence|Gadsden|Vestavia Hills|Prattville|Phenix City|Alabaster|Opelika|Northport|Enterprise|Daphne|Anniston|Selma|Fairhope|Talladega"],
    ["AK", "Alaska", "Anchorage|Fairbanks|Juneau|Sitka|Ketchikan|Wasilla|Kenai|Kodiak|Bethel|Palmer|Homer|Soldotna|Valdez|Nome|Utqiagvik|Seward|Cordova|Dillingham|Petersburg|Wrangell|Skagway|Haines|Unalaska|Kotzebue"],
    ["AZ", "Arizona", "Phoenix|Tucson|Mesa|Chandler|Scottsdale|Glendale|Gilbert|Tempe|Peoria|Surprise|Yuma|Avondale|Flagstaff|Goodyear|Buckeye|Lake Havasu City|Casa Grande|Sierra Vista|Maricopa|Oro Valley|Prescott|Bullhead City|Sedona|Kingman|Nogales"],
    ["AR", "Arkansas", "Little Rock|Fort Smith|Fayetteville|Springdale|Jonesboro|North Little Rock|Conway|Rogers|Pine Bluff|Bentonville|Hot Springs|Benton|Texarkana|Sherwood|Jacksonville|Russellville|Bella Vista|West Memphis|Paragould|Cabot|Searcy|Van Buren|El Dorado|Blytheville"],
    ["CA", "California", "Los Angeles|San Diego|San Jose|San Francisco|Fresno|Sacramento|Long Beach|Oakland|Bakersfield|Anaheim|Santa Ana|Riverside|Stockton|Irvine|Chula Vista|Fremont|San Bernardino|Modesto|Santa Rosa|Oxnard|Pasadena|Santa Barbara|Palm Springs|Monterey|Eureka|Napa|Redding|San Luis Obispo|Santa Cruz|Compton"],
    ["CO", "Colorado", "Denver|Colorado Springs|Aurora|Fort Collins|Lakewood|Thornton|Arvada|Westminster|Pueblo|Boulder|Centennial|Greeley|Longmont|Loveland|Grand Junction|Broomfield|Castle Rock|Commerce City|Parker|Littleton|Durango|Aspen|Vail|Telluride|Steamboat Springs"],
    ["CT", "Connecticut", "Bridgeport|New Haven|Stamford|Hartford|Waterbury|Norwalk|Danbury|New Britain|West Hartford|Greenwich|Hamden|Meriden|Bristol|Fairfield|Manchester|West Haven|Milford|Stratford|Middletown|Norwich|Mystic|New London|Westport|Ridgefield"],
    ["DE", "Delaware", "Wilmington|Dover|Newark|Middletown|Smyrna|Milford|Seaford|Georgetown|Elsmere|New Castle|Clayton|Lewes|Millsboro|Laurel|Harrington|Camden|Rehoboth Beach|Bethany Beach|Delmar|Bridgeville|Newport|Selbyville|Fenwick Island|Dewey Beach"],
    ["FL", "Florida", "Jacksonville|Miami|Tampa|Orlando|St. Petersburg|Hialeah|Tallahassee|Fort Lauderdale|Port St. Lucie|Cape Coral|Pembroke Pines|Hollywood|Gainesville|Miramar|Coral Springs|Clearwater|Pensacola|Key West|Daytona Beach|Sarasota|Naples|Boca Raton|West Palm Beach|Lakeland|Fort Myers|Biloxi Beach"],
    ["GA", "Georgia", "Atlanta|Augusta|Columbus|Macon|Savannah|Athens|Sandy Springs|Roswell|Albany|Johns Creek|Warner Robins|Alpharetta|Marietta|Valdosta|Smyrna|Dunwoody|Brookhaven|Peachtree City|Gainesville|Rome|Dalton|Brunswick|Americus|Thomasville|Statesboro"],
    ["HI", "Hawaii", "Honolulu|Hilo|Kailua|Kapolei|Kaneohe|Pearl City|Waipahu|Kahului|Lahaina|Kihei|Wailuku|Kailua-Kona|Lihue|Kapaa|Mililani|Ewa Beach|Waimea|Haleiwa|Hanalei|Makawao|Paia|Pahoa|Volcano|Captain Cook"],
    ["ID", "Idaho", "Boise|Meridian|Nampa|Idaho Falls|Pocatello|Caldwell|Coeur d'Alene|Twin Falls|Lewiston|Post Falls|Rexburg|Eagle|Moscow|Kuna|Ammon|Chubbuck|Hayden|Mountain Home|Blackfoot|Garden City|Jerome|Burley|Sandpoint|Ketchum|Sun Valley"],
    ["IL", "Illinois", "Chicago|Aurora|Joliet|Naperville|Rockford|Springfield|Elgin|Peoria|Champaign|Waukegan|Cicero|Bloomington|Arlington Heights|Evanston|Decatur|Schaumburg|Bolingbrook|Palatine|Skokie|Des Plaines|Orland Park|Tinley Park|Oak Lawn|Urbana|Carbondale|Galena"],
    ["IN", "Indiana", "Indianapolis|Fort Wayne|Evansville|South Bend|Carmel|Fishers|Bloomington|Hammond|Gary|Lafayette|Muncie|Terre Haute|Kokomo|Noblesville|Anderson|Elkhart|Mishawaka|Greenwood|Jeffersonville|Columbus|Portage|Valparaiso|Richmond|Michigan City|New Albany"],
    ["IA", "Iowa", "Des Moines|Cedar Rapids|Davenport|Sioux City|Iowa City|Waterloo|Ames|West Des Moines|Council Bluffs|Dubuque|Ankeny|Urbandale|Cedar Falls|Marion|Bettendorf|Mason City|Marshalltown|Clinton|Burlington|Fort Dodge|Ottumwa|Muscatine|Coralville|Newton|Decorah"],
    ["KS", "Kansas", "Wichita|Overland Park|Kansas City|Olathe|Topeka|Lawrence|Shawnee|Manhattan|Lenexa|Salina|Hutchinson|Leavenworth|Leawood|Dodge City|Garden City|Emporia|Junction City|Derby|Prairie Village|Hays|Liberal|Pittsburg|Newton|Great Bend|Abilene"],
    ["KY", "Kentucky", "Louisville|Lexington|Bowling Green|Owensboro|Covington|Richmond|Georgetown|Florence|Hopkinsville|Nicholasville|Elizabethtown|Henderson|Frankfort|Paducah|Ashland|Murray|Danville|Berea|Bardstown|Somerset|Pikeville|Maysville|Radcliff|Shelbyville|Mayfield"],
    ["LA", "Louisiana", "New Orleans|Baton Rouge|Shreveport|Lafayette|Lake Charles|Kenner|Bossier City|Monroe|Alexandria|Houma|Metairie|Slidell|Hammond|Ruston|Natchitoches|Thibodaux|New Iberia|Opelousas|Covington|Mandeville|Gretna|Morgan City|Bogalusa|Minden|Abbeville"],
    ["ME", "Maine", "Portland|Lewiston|Bangor|South Portland|Auburn|Biddeford|Sanford|Saco|Augusta|Westbrook|Waterville|Brunswick|Scarborough|Presque Isle|Bath|Belfast|Rockland|Camden|Bar Harbor|Kennebunk|Ellsworth|Calais|Kittery|Farmington|Skowhegan"],
    ["MD", "Maryland", "Baltimore|Frederick|Rockville|Gaithersburg|Bowie|Hagerstown|Annapolis|College Park|Salisbury|Laurel|Greenbelt|Cumberland|Westminster|Ocean City|Easton|Cambridge|Columbia|Germantown|Silver Spring|Towson|Bethesda|Takoma Park|Aberdeen|Havre de Grace|Elkton"],
    ["MA", "Massachusetts", "Boston|Worcester|Springfield|Cambridge|Lowell|Brockton|Quincy|Lynn|New Bedford|Fall River|Newton|Somerville|Lawrence|Framingham|Haverhill|Waltham|Malden|Medford|Taunton|Chicopee|Salem|Plymouth|Provincetown|Nantucket|Amherst|Northampton"],
    ["MI", "Michigan", "Detroit|Grand Rapids|Warren|Sterling Heights|Ann Arbor|Lansing|Flint|Dearborn|Livonia|Troy|Westland|Farmington Hills|Kalamazoo|Wyoming|Southfield|Rochester Hills|Taylor|Pontiac|Saginaw|Traverse City|Muskegon|Battle Creek|Marquette|Holland|Mackinaw City"],
    ["MN", "Minnesota", "Minneapolis|Saint Paul|Rochester|Duluth|Bloomington|Brooklyn Park|Plymouth|Maple Grove|Woodbury|St. Cloud|Eagan|Eden Prairie|Coon Rapids|Burnsville|Blaine|Lakeville|Minnetonka|Apple Valley|Edina|Mankato|Moorhead|Winona|Bemidji|Brainerd|Hibbing"],
    ["MS", "Mississippi", "Jackson|Gulfport|Southaven|Hattiesburg|Biloxi|Meridian|Tupelo|Olive Branch|Greenville|Horn Lake|Clinton|Pearl|Madison|Starkville|Ridgeland|Columbus|Vicksburg|Pascagoula|Oxford|Natchez|Brandon|Laurel|Clarksdale|Greenwood|Corinth"],
    ["MO", "Missouri", "Kansas City|St. Louis|Springfield|Columbia|Independence|Lee's Summit|O'Fallon|St. Joseph|St. Charles|St. Peters|Blue Springs|Florissant|Joplin|Chesterfield|Jefferson City|Cape Girardeau|Wentzville|Wildwood|University City|Branson|Hannibal|Rolla|Sedalia|Lebanon|Kirkwood"],
    ["MT", "Montana", "Billings|Missoula|Great Falls|Bozeman|Butte|Helena|Kalispell|Havre|Anaconda|Miles City|Belgrade|Livingston|Laurel|Whitefish|Lewistown|Sidney|Glendive|Columbia Falls|Polson|Hamilton|Dillon|Hardin|Cut Bank|Red Lodge|West Yellowstone"],
    ["NE", "Nebraska", "Omaha|Lincoln|Bellevue|Grand Island|Kearney|Fremont|Hastings|Norfolk|North Platte|Papillion|Columbus|La Vista|Scottsbluff|South Sioux City|Beatrice|Lexington|Gering|Alliance|Blair|York|McCook|Nebraska City|Seward|Crete|Sidney"],
    ["NV", "Nevada", "Las Vegas|Henderson|Reno|North Las Vegas|Sparks|Carson City|Fernley|Elko|Mesquite|Boulder City|Fallon|Winnemucca|Ely|Yerington|Pahrump|Minden|Gardnerville|Incline Village|Laughlin|Tonopah|Lovelock|Wells|Virginia City|Battle Mountain|Hawthorne"],
    ["NH", "New Hampshire", "Manchester|Nashua|Concord|Derry|Dover|Rochester|Salem|Merrimack|Hudson|Londonderry|Keene|Bedford|Portsmouth|Goffstown|Laconia|Hampton|Milford|Durham|Exeter|Windham|Hooksett|Claremont|Lebanon|Pelham|Somersworth|Conway"],
    ["NJ", "New Jersey", "Newark|Jersey City|Paterson|Elizabeth|Lakewood|Edison|Woodbridge|Toms River|Hamilton|Trenton|Clifton|Camden|Brick|Cherry Hill|Passaic|Union City|Bayonne|East Orange|Vineland|New Brunswick|Hoboken|Princeton|Atlantic City|Asbury Park|Morristown|Montclair"],
    ["NM", "New Mexico", "Albuquerque|Las Cruces|Rio Rancho|Santa Fe|Roswell|Farmington|Clovis|Hobbs|Alamogordo|Carlsbad|Gallup|Deming|Los Lunas|Chaparral|Sunland Park|Portales|Los Alamos|Artesia|Lovington|Silver City|Taos|Socorro|Ruidoso|Espanola|Truth or Consequences"],
    ["NY", "New York", "New York|Brooklyn|Buffalo|Rochester|Yonkers|Syracuse|Albany|New Rochelle|Mount Vernon|Schenectady|Utica|White Plains|Hempstead|Troy|Niagara Falls|Binghamton|Freeport|Valley Stream|Long Beach|Ithaca|Saratoga Springs|Poughkeepsie|Plattsburgh|Watertown|Elmira|Jamestown|Lake Placid|Cooperstown"],
    ["NC", "North Carolina", "Charlotte|Raleigh|Greensboro|Durham|Winston-Salem|Fayetteville|Cary|Wilmington|High Point|Concord|Greenville|Asheville|Gastonia|Jacksonville|Chapel Hill|Rocky Mount|Huntersville|Burlington|Wilson|Kannapolis|Apex|Hickory|Goldsboro|Boone|Kill Devil Hills"],
    ["ND", "North Dakota", "Fargo|Bismarck|Grand Forks|Minot|West Fargo|Williston|Dickinson|Mandan|Jamestown|Wahpeton|Devils Lake|Watford City|Valley City|Grafton|Beulah|Rugby|Horace|Casselton|Harvey|Carrington|Bottineau|Langdon|Hettinger|Oakes"],
    ["OH", "Ohio", "Columbus|Cleveland|Cincinnati|Toledo|Akron|Dayton|Parma|Canton|Youngstown|Lorain|Hamilton|Springfield|Kettering|Elyria|Lakewood|Cuyahoga Falls|Middletown|Euclid|Newark|Mansfield|Mentor|Beavercreek|Cleveland Heights|Dublin|Zanesville|Athens"],
    ["OK", "Oklahoma", "Oklahoma City|Tulsa|Norman|Broken Arrow|Edmond|Lawton|Moore|Midwest City|Enid|Stillwater|Muskogee|Bartlesville|Owasso|Shawnee|Yukon|Ardmore|Ponca City|Bixby|Duncan|Del City|Sapulpa|Jenks|Mustang|Sand Springs|Claremore"],
    ["OR", "Oregon", "Portland|Salem|Eugene|Gresham|Hillsboro|Beaverton|Bend|Medford|Springfield|Corvallis|Albany|Tigard|Lake Oswego|Keizer|Grants Pass|Oregon City|McMinnville|Redmond|Tualatin|West Linn|Woodburn|Newberg|Roseburg|Klamath Falls|Ashland|Astoria|Cannon Beach|Hood River"],
    ["PA", "Pennsylvania", "Philadelphia|Pittsburgh|Allentown|Reading|Scranton|Bethlehem|Lancaster|Harrisburg|Altoona|Erie|York|State College|Wilkes-Barre|Easton|Chester|Johnstown|Williamsport|Norristown|Hazleton|Pottsville|Gettysburg|Lebanon|New Castle|Levittown|Doylestown"],
    ["RI", "Rhode Island", "Providence|Warwick|Cranston|Pawtucket|East Providence|Woonsocket|Newport|Central Falls|Westerly|Cumberland|Coventry|North Providence|South Kingstown|West Warwick|Johnston|North Kingstown|Bristol|Smithfield|Lincoln|Portsmouth|Barrington|Middletown|Narragansett|Tiverton|Wakefield"],
    ["SC", "South Carolina", "Charleston|Columbia|North Charleston|Mount Pleasant|Rock Hill|Greenville|Summerville|Sumter|Goose Creek|Hilton Head Island|Florence|Spartanburg|Myrtle Beach|Aiken|Anderson|Greer|Mauldin|Greenwood|North Augusta|Easley|Simpsonville|Hanahan|Lexington|Conway|Beaufort|Clemson"],
    ["SD", "South Dakota", "Sioux Falls|Rapid City|Aberdeen|Brookings|Watertown|Mitchell|Yankton|Pierre|Huron|Spearfish|Vermillion|Brandon|Box Elder|Madison|Sturgis|Belle Fourche|Harrisburg|Tea|Dell Rapids|Hot Springs|Milbank|Mobridge|Lead|Deadwood|Custer"],
    ["TN", "Tennessee", "Nashville|Memphis|Knoxville|Chattanooga|Clarksville|Murfreesboro|Franklin|Jackson|Johnson City|Bartlett|Hendersonville|Kingsport|Collierville|Smyrna|Cleveland|Brentwood|Germantown|Columbia|Spring Hill|La Vergne|Gallatin|Cookeville|Oak Ridge|Gatlinburg|Pigeon Forge"],
    ["TX", "Texas", "Houston|San Antonio|Dallas|Austin|Fort Worth|El Paso|Arlington|Corpus Christi|Plano|Laredo|Lubbock|Garland|Irving|Amarillo|Brownsville|McKinney|Frisco|Pasadena|Killeen|McAllen|Waco|Midland|Odessa|Galveston|Abilene|Tyler"],
    ["UT", "Utah", "Salt Lake City|West Valley City|Provo|West Jordan|Orem|Sandy|Ogden|St. George|Layton|South Jordan|Lehi|Millcreek|Taylorsville|Logan|Murray|Draper|Bountiful|Riverton|Herriman|Spanish Fork|Roy|Pleasant Grove|Cedar City|Park City|Moab"],
    ["VT", "Vermont", "Burlington|South Burlington|Rutland|Barre|Montpelier|Winooski|St. Albans|Newport|Vergennes|Brattleboro|Bennington|Middlebury|Essex Junction|Colchester|Williston|Milton|Stowe|St. Johnsbury|Springfield|Woodstock|Manchester|Randolph|Waterbury|Shelburne|Hartford"],
    ["VA", "Virginia", "Virginia Beach|Norfolk|Chesapeake|Richmond|Newport News|Alexandria|Hampton|Roanoke|Portsmouth|Suffolk|Lynchburg|Harrisonburg|Charlottesville|Danville|Manassas|Fredericksburg|Winchester|Blacksburg|Leesburg|Williamsburg|Staunton|Arlington|Fairfax|Falls Church|Petersburg"],
    ["WA", "Washington", "Seattle|Spokane|Tacoma|Vancouver|Bellevue|Kent|Everett|Renton|Spokane Valley|Federal Way|Yakima|Kirkland|Bellingham|Kennewick|Auburn|Pasco|Marysville|Redmond|Sammamish|Olympia|Richland|Walla Walla|Wenatchee|Port Angeles|Bremerton"],
    ["WV", "West Virginia", "Charleston|Huntington|Morgantown|Parkersburg|Wheeling|Weirton|Fairmont|Martinsburg|Beckley|Clarksburg|South Charleston|St. Albans|Vienna|Bluefield|Moundsville|Bridgeport|Oak Hill|Dunbar|Elkins|Nitro|Hurricane|Princeton|Charles Town|Buckhannon|Lewisburg"],
    ["WI", "Wisconsin", "Milwaukee|Madison|Green Bay|Kenosha|Racine|Appleton|Waukesha|Eau Claire|Oshkosh|Janesville|West Allis|La Crosse|Sheboygan|Wauwatosa|Fond du Lac|New Berlin|Wausau|Brookfield|Greenfield|Beloit|Manitowoc|Menomonee Falls|Superior|Stevens Point|Sturgeon Bay"],
    ["WY", "Wyoming", "Cheyenne|Casper|Laramie|Gillette|Rock Springs|Sheridan|Green River|Evanston|Riverton|Jackson|Cody|Rawlins|Lander|Torrington|Powell|Douglas|Worland|Buffalo|Wheatland|Newcastle|Thermopolis|Kemmerer|Pinedale|Lusk|Dubois"],
  ].map(([code, name, cities]) => ({ code, name, cities: cities.split("|") }));
  // one odd entry guard: "Biloxi Beach" is not a real place, remove it if it slipped in
  STATES.forEach((s) => { s.cities = s.cities.filter((c) => c !== "Biloxi Beach"); });

  // Washington, D.C. is not a state, but it needs a home in the state/city picker.
  if (!STATES.some((s) => s.code === "DC")) {
    STATES.push({ code: "DC", name: "District of Columbia", cities: ["Washington, D.C."] });
  }

  /* ------------------------------------------------------------------------------------ *
   *  FLAGS - simplified drawings, 3:2 canvas (60 x 40), cropped to a circle in the picker
   * ------------------------------------------------------------------------------------ */
  const NAVY = "#0b2a6b", RED = "#bf0a30", WHITE = "#ffffff", GOLD = "#f2b705", SKY = "#5fa8e0", GREEN = "#0f7a3d", BLUE = "#1d4e9b";
  const R = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
  const C = (cx, cy, r, f, s, sw) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${sw || 1}"` : ""}/>`;
  const P = (pts, f, s, sw) => `<polygon points="${pts}" fill="${f}"${s ? ` stroke="${s}" stroke-width="${sw || 1}"` : ""}/>`;
  const L = (x1, y1, x2, y2, s, sw) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${s}" stroke-width="${sw || 1}" stroke-linecap="round"/>`;
  const E = (cx, cy, rx, ry, f) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}"/>`;
  const STAR = (cx, cy, r, f, n = 5) => {
    const pts = [];
    for (let i = 0; i < n * 2; i++) {
      const a = (Math.PI / n) * i - Math.PI / 2, rr = i % 2 ? r * (n === 5 ? 0.4 : 0.45) : r;
      pts.push((cx + Math.cos(a) * rr).toFixed(1) + "," + (cy + Math.sin(a) * rr).toFixed(1));
    }
    return P(pts.join(" "), f);
  };
  const RING = (cx, cy, r, n, dot, f) => Array.from({ length: n }, (_, i) => { const a = (Math.PI * 2 * i) / n; return C((cx + Math.cos(a) * r).toFixed(1), (cy + Math.sin(a) * r).toFixed(1), dot, f); }).join("");
  const SEAL = (bg, ring, inner) => C(30, 20, 11, bg, ring, 1.6) + C(30, 20, 7.5, inner || bg, ring, 0.7) + STAR(30, 20, 4, ring);
  const FLAGS = {
    AL: () => R(0, 0, 60, 40, WHITE) + L(0, 0, 60, 40, RED, 6) + L(60, 0, 0, 40, RED, 6),
    AK: () => R(0, 0, 60, 40, NAVY) + [[12, 30], [19, 26], [25, 24], [31, 24], [33, 16], [41, 14], [43, 21]].map(([x, y]) => STAR(x, y, 2.6, GOLD)).join("") + STAR(46, 6, 3.6, GOLD),
    AZ: () => R(0, 0, 60, 40, "#0a2f7a") + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => { const a1 = Math.PI + (Math.PI / 12) * i, a2 = a1 + Math.PI / 12; return P(`30,20 ${(30 + Math.cos(a1) * 40).toFixed(1)},${(20 + Math.sin(a1) * 40).toFixed(1)} ${(30 + Math.cos(a2) * 40).toFixed(1)},${(20 + Math.sin(a2) * 40).toFixed(1)}`, i % 2 ? GOLD : RED); }).join("") + R(0, 20, 60, 20, "#0a2f7a") + STAR(30, 20, 6, "#c76b2b"),
    AR: () => R(0, 0, 60, 40, RED) + P("30,2 53,20 30,38 7,20", WHITE) + P("30,6 48,20 30,34 12,20", "#123c8c") + STAR(30, 20, 4.5, WHITE) + STAR(30, 10, 2, WHITE) + STAR(30, 30, 2, WHITE),
    CA: () => R(0, 0, 60, 40, WHITE) + R(0, 33, 60, 7, RED) + E(30, 23, 11, 5.5, "#7a4a1d") + C(23, 17, 3.2, "#7a4a1d") + STAR(8, 8, 4, RED),
    CO: () => R(0, 0, 60, 13.4, "#1b3a8c") + R(0, 13.4, 60, 13.3, WHITE) + R(0, 26.7, 60, 13.3, "#1b3a8c") + C(25, 20, 11, "none", RED, 5) + C(27, 20, 5.5, GOLD),
    CT: () => R(0, 0, 60, 40, "#1b3a8c") + P("20,8 40,8 40,24 30,33 20,24", WHITE, "#c9a24a", 1.2) + RING(30, 17, 5, 3, 1.6, "#6b3fa0"),
    DE: () => R(0, 0, 60, 40, "#7aa7d9") + P("30,4 52,20 30,36 8,20", "#f0d9a0") + C(30, 20, 5, "#c0392b") + C(30, 20, 2.6, "#2e6db4"),
    FL: () => R(0, 0, 60, 40, WHITE) + L(0, 0, 60, 40, RED, 6) + L(60, 0, 0, 40, RED, 6) + C(30, 20, 9, "#2a62a8", WHITE, 1.4) + C(30, 20, 5, "#e6c36a"),
    GA: () => R(0, 0, 60, 13.4, RED) + R(0, 13.4, 60, 13.3, WHITE) + R(0, 26.7, 60, 13.3, RED) + R(0, 0, 28, 21, "#1f3f8f") + C(14, 11, 5, "none", GOLD, 1.8) + C(14, 11, 1.6, WHITE),
    HI: () => [0, 1, 2, 3, 4, 5, 6, 7].map((i) => R(0, i * 5, 60, 5, ["#fff", "#c8102e", "#fff", "#012169", "#fff", "#c8102e", "#fff", "#012169"][i])).join("") + R(0, 0, 25, 20, "#012169") + L(0, 0, 25, 20, WHITE, 3) + L(25, 0, 0, 20, WHITE, 3) + L(0, 0, 25, 20, "#c8102e", 1) + L(25, 0, 0, 20, "#c8102e", 1) + R(10, 0, 5, 20, WHITE) + R(0, 7.5, 25, 5, WHITE) + R(11, 0, 3, 20, "#c8102e") + R(0, 8.5, 25, 3, "#c8102e"),
    ID: () => R(0, 0, 60, 40, "#1b3a8c") + SEAL("#e4c25c", GOLD, "#1d5a9a"),
    IL: () => R(0, 0, 60, 40, WHITE) + C(30, 20, 11, "#e8f2fa", "#2a62a8", 1.6) + P("24,24 30,12 36,24", "#7a4a1d") + C(30, 28, 3, "#2f8f4e"),
    IN: () => R(0, 0, 60, 40, "#1d3f9c") + RING(30, 20, 11, 13, 1.4, GOLD) + P("30,10 34,22 26,22", GOLD) + R(28.5, 22, 3, 7, GOLD) + STAR(30, 6, 2.6, GOLD),
    IA: () => R(0, 0, 20, 40, "#1d3f9c") + R(20, 0, 20, 40, WHITE) + R(40, 0, 20, 40, RED) + E(30, 19, 7, 6, "#caa24c") + P("30,10 33,16 27,16", "#caa24c"),
    KS: () => R(0, 0, 60, 40, NAVY) + C(30, 9, 4.5, GOLD) + C(30, 9, 2, "#5b3a12") + C(30, 27, 8, "#e6c36a", GOLD, 1) + C(30, 27, 4.5, "#2a62a8"),
    KY: () => R(0, 0, 60, 40, "#12306b") + C(30, 20, 11, WHITE, GOLD, 1.6) + C(26, 20, 3, "#caa24c") + C(34, 20, 3, "#7a4a1d") + RING(30, 20, 13, 14, 0.8, GOLD),
    LA: () => R(0, 0, 60, 40, "#3f6fbf") + E(30, 22, 8, 7, WHITE) + C(30, 13, 4, WHITE) + P("34,11 42,14 34,15", "#caa24c") + C(30, 24, 1.8, RED),
    ME: () => R(0, 0, 60, 40, NAVY) + C(30, 20, 11, "#e9d9a8", GOLD, 1.4) + P("30,10 36,22 24,22", "#2f8f4e") + R(29, 22, 2, 6, "#6b4a1a") + STAR(30, 7, 2.4, WHITE),
    MD: () => R(0, 0, 30, 20, GOLD) + R(30, 0, 30, 20, WHITE) + R(0, 20, 30, 20, WHITE) + R(30, 20, 30, 20, GOLD) + [2, 12, 22].map((x) => R(x, 0, 4, 20, "#111") + R(30 + x, 20, 4, 20, "#111")).join("") + P("45,3 55,10 45,17 35,10", RED) + P("15,23 25,30 15,37 5,30", RED),
    MA: () => R(0, 0, 60, 40, WHITE) + P("21,6 39,6 39,22 30,32 21,22", "#1d4e9b", "#0b2a6b", 1) + STAR(30, 16, 5, GOLD) + L(24, 25, 36, 9, WHITE, 1.2),
    MI: () => R(0, 0, 60, 40, "#1d3f9c") + C(30, 20, 11, WHITE, GOLD, 1.4) + P("24,25 30,12 36,25", "#7a4a1d") + RING(30, 20, 14, 13, 0.9, WHITE),
    MN: () => R(0, 0, 60, 40, "#7ec8e3") + P("0,0 36,0 20,22 30,40 0,40", "#0b2a6b") + STAR(13, 20, 8, WHITE, 8),
    MS: () => R(0, 0, 60, 40, "#c8102e") + R(8, 0, 44, 40, "#0b2a6b") + R(5, 0, 3, 40, GOLD) + R(52, 0, 3, 40, GOLD) + C(30, 20, 8, WHITE) + C(30, 20, 3, GOLD) + RING(30, 20, 12.5, 20, 0.9, WHITE),
    MO: () => R(0, 0, 60, 13.4, RED) + R(0, 13.4, 60, 13.3, WHITE) + R(0, 26.7, 60, 13.3, "#1d3f9c") + C(30, 20, 9, "#1d3f9c", WHITE, 1.4) + C(30, 20, 5, "#e6c36a"),
    MT: () => R(0, 0, 60, 40, "#1d3f9c") + SEAL("#e6c36a", GOLD, "#7aa7d9"),
    NE: () => R(0, 0, 60, 40, NAVY) + SEAL("#e6c36a", GOLD, "#7aa7d9"),
    NV: () => R(0, 0, 60, 40, "#0033a0") + STAR(30, 20, 7, "#d5d9dd") + `<path d="M16,28 Q10,10 24,6" stroke="#2f8f4e" stroke-width="3" fill="none"/><path d="M44,28 Q50,10 36,6" stroke="#2f8f4e" stroke-width="3" fill="none"/>` + R(18, 31, 24, 3, GOLD),
    NH: () => R(0, 0, 60, 40, "#12306b") + C(30, 20, 11, WHITE, "#7aa7d9", 1.4) + P("24,25 36,25 33,17 27,17", "#6b4a1a") + RING(30, 20, 14, 9, 0.9, "#7aa7d9"),
    NJ: () => R(0, 0, 60, 40, "#f4d35e") + P("22,6 38,6 38,22 30,32 22,22", "#1d3f9c", "#0b2a6b", 1) + C(30, 15, 3.5, WHITE) + R(18, 12, 3, 14, "#caa24c") + R(39, 12, 3, 14, "#caa24c"),
    NM: () => R(0, 0, 60, 40, "#ffd100") + C(30, 20, 5, "none", RED, 1.8) + [0, 1, 2, 3].map((i) => { const dx = [0, 1, 0, -1][i], dy = [-1, 0, 1, 0][i], px = -dy, py = dx; return [-2.5, 0, 2.5].map((o) => L(30 + dx * 7 + px * o, 20 + dy * 7 + py * o, 30 + dx * 13 + px * o, 20 + dy * 13 + py * o, RED, 1.4)).join(""); }).join(""),
    NY: () => R(0, 0, 60, 40, "#12306b") + P("22,5 38,5 38,22 30,31 22,22", "#cfe5f5", "#caa24c", 1.2) + R(22, 17, 16, 5, "#2f8f4e") + C(30, 11, 3, GOLD),
    NC: () => R(0, 0, 18, 40, "#12306b") + STAR(9, 20, 5, WHITE) + R(18, 0, 42, 20, RED) + R(18, 20, 42, 20, WHITE) + R(18, 0, 1.5, 40, WHITE),
    ND: () => R(0, 0, 60, 40, "#0b2a6b") + E(30, 20, 9, 7, "#caa24c") + P("30,14 35,20 30,27 25,20", RED) + STAR(30, 7, 2.6, GOLD),
    OH: () => `<clipPath id="ohc"><polygon points="0,2 60,11 44,20 60,29 0,38"/></clipPath><g clip-path="url(#ohc)">` + R(0, 0, 60, 40, WHITE) + R(0, 2, 60, 6.8, RED) + R(0, 15, 60, 6.8, RED) + R(0, 28, 60, 8, RED) + `</g>` + P("0,9 24,20 0,31", "#0b2a6b") + C(8, 20, 3.4, WHITE) + C(8, 20, 1.6, RED),
    OK: () => R(0, 0, 60, 40, "#6ca6dc") + E(30, 20, 7, 11, "#d9c28c") + E(30, 20, 7, 11, "none") + L(30, 6, 30, 34, "#7a4a1d", 1.5) + [0, 1, 2, 3].map((i) => L(24, 11 + i * 5, 36, 11 + i * 5, "#7a4a1d", 0.8)).join("") + L(22, 6, 22, 34, WHITE, 1.2) + L(38, 6, 38, 34, WHITE, 1.2),
    OR: () => R(0, 0, 60, 40, NAVY) + P("21,6 39,6 39,23 30,33 21,23", GOLD) + C(30, 14, 3.4, "#b8860b") + R(24, 19, 12, 2, "#2a62a8"),
    PA: () => R(0, 0, 60, 40, "#1d3f9c") + P("22,5 38,5 38,22 30,31 22,22", "#f1e3b5", "#caa24c", 1.2) + R(22, 12, 16, 3, "#2a62a8") + R(22, 17, 16, 3, "#2f8f4e") + E(15, 22, 3, 6, "#7a4a1d") + E(45, 22, 3, 6, "#7a4a1d"),
    RI: () => R(0, 0, 60, 40, WHITE) + RING(30, 18, 12, 13, 1.3, GOLD) + C(30, 11, 2.2, "none", "#caa24c", 1.4) + L(30, 13, 30, 28, "#caa24c", 1.8) + L(25, 17, 35, 17, "#caa24c", 1.6) + `<path d="M22,24 Q30,33 38,24" stroke="#caa24c" stroke-width="1.8" fill="none"/>` + R(14, 33, 32, 3, "#1d3f9c"),
    SC: () => R(0, 0, 60, 40, "#1e4d8c") + R(29, 14, 2, 14, WHITE) + [-3, -2, -1, 0, 1, 2, 3].map((i) => L(30, 15, 30 + i * 4.5, 8 + Math.abs(i) * 1.5, WHITE, 1.3)).join("") + C(14, 11, 4, WHITE) + C(15.8, 10.2, 3.4, "#1e4d8c"),
    SD: () => R(0, 0, 60, 40, "#6ca6dc") + C(30, 20, 13, "none", GOLD, 3.4) + C(30, 20, 9, "#cfe5f5") + C(30, 20, 5, "#2a62a8"),
    TN: () => R(0, 0, 60, 40, "#c8102e") + R(53, 0, 2, 40, WHITE) + R(55, 0, 5, 40, "#1d3f9c") + C(30, 20, 10, WHITE) + C(30, 20, 8.2, "#1d3f9c") + STAR(30, 15.5, 2.4, WHITE) + STAR(26, 23, 2.4, WHITE) + STAR(34, 23, 2.4, WHITE),
    TX: () => R(0, 0, 20, 40, "#002868") + STAR(10, 20, 6.5, WHITE) + R(20, 0, 40, 20, WHITE) + R(20, 20, 40, 20, "#bf0a30"),
    UT: () => R(0, 0, 60, 40, "#12306b") + SEAL("#f1e3b5", GOLD, "#cfe5f5") + P("30,13 35,24 25,24", GOLD),
    VT: () => R(0, 0, 60, 40, "#1d3f9c") + C(30, 20, 11, "#cfe5f5", GOLD, 1.3) + P("30,9 36,22 24,22", "#2f8f4e") + R(29, 22, 2, 6, "#6b4a1a") + RING(30, 20, 14, 10, 0.8, GOLD),
    VA: () => R(0, 0, 60, 40, "#12306b") + C(30, 20, 11, WHITE, "#2a62a8", 1.4) + P("26,28 34,28 32,14 28,14", "#6a3d9a") + C(30, 12, 2.6, "#caa24c") + R(24, 29, 12, 2, "#7a4a1d"),
    WA: () => R(0, 0, 60, 40, "#0f6a3d") + C(30, 20, 11, "#12306b", GOLD, 1.6) + C(30, 20, 7, "#d8b583") + C(30, 18, 3, "#6b4a1a"),
    WV: () => R(0, 0, 60, 40, WHITE) + R(0, 0, 60, 40, "none") + `<rect x="1.5" y="1.5" width="57" height="37" fill="none" stroke="#1d3f9c" stroke-width="3"/>` + C(30, 20, 9, "#e8efe0", "#2f8f4e", 1.6) + P("24,24 30,13 36,24", "#8a8a8a") + R(18, 27, 24, 3, RED),
    WI: () => R(0, 0, 60, 40, NAVY) + P("22,5 38,5 38,22 30,31 22,22", WHITE, GOLD, 1.2) + R(22, 15, 16, 2, "#2a62a8") + C(30, 11, 3, "#7a4a1d") + STAR(30, 22, 2.6, GOLD),
    WY: () => R(0, 0, 60, 40, RED) + R(2.5, 2.5, 55, 35, WHITE) + R(5, 5, 50, 30, "#12306b") + E(30, 21, 11, 7, WHITE) + C(21, 18, 4.4, WHITE) + P("22,12 20,9 24,11", WHITE) + R(24, 27, 2, 5, WHITE) + R(34, 27, 2, 5, WHITE),
  };
  FLAGS.DC = () => R(0, 0, 60, 40, WHITE) + STAR(30, 8, 3, GOLD) + STAR(21, 15, 3, GOLD) + STAR(39, 15, 3, GOLD) + R(0, 26, 60, 4, RED) + R(0, 34, 60, 4, RED);
  const flagURI = (code) => {
    const draw = FLAGS[code];
    const inner = draw ? draw() : R(0, 0, 60, 40, "#334");
    const x = { TX: 1, NC: 1, MN: 1, OH: 1, GA: 3, HI: 3 }[code] ?? 10;   // flags with the design on the left are cropped from the left
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} 0 40 40" width="80" height="80">${inner}</svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  };

  /* ------------------------------------------------------------------------------------ *
   *  GAME DATA: add every city to the game's own list, and tell the tax engine its state
   * ------------------------------------------------------------------------------------ */
  let addedCities = [];
  const stateOfCity = {};
  function addCitiesToGame() {
    try {
      const W = window;
      W.CITIES = W.CITIES || {};
      const list = (W.CITIES.us = W.CITIES.us || []);
      const have = new Set(list);
      const tax = W.BitLifeTaxEngine && W.BitLifeTaxEngine.CITY_STATE;
      // the game's own US cities keep their state if the tax engine knows it
      if (tax) Object.keys(tax).forEach((c) => {
        const st = STATES.find((s) => s.code === tax[c]);
        if (st && !st.cities.includes(c)) st.cities.push(c);
      });
      STATES.forEach((s) => s.cities.forEach((c) => {
        if (!have.has(c)) { list.push(c); have.add(c); addedCities.push(c); }
        if (!stateOfCity[c]) stateOfCity[c] = s.code;
        if (tax && !tax[c]) tax[c] = s.code;
      }));
    } catch (e) { console.warn("[" + ID + "] could not extend the city list", e); }
  }
  function removeCitiesFromGame() {
    try {
      const list = window.CITIES && window.CITIES.us;
      if (list) addedCities.forEach((c) => { const i = list.indexOf(c); if (i >= 0) list.splice(i, 1); });
      const tax = window.BitLifeTaxEngine && window.BitLifeTaxEngine.CITY_STATE;
      if (tax) Object.keys(stateOfCity).forEach((c) => { if (tax[c] === stateOfCity[c]) { /* keep: harmless */ } });
      addedCities = [];
    } catch (e) { /* ignore */ }
  }


  /* ------------------------------------------------------------------------------------ *
   *  NATIVE INTEGRATION
   *  This file is loaded directly by game.html. It is not a content pack and has no on/off
   *  switch. It extends the game's US city list and tax map, and exposes the state data for
   *  the native New Life picker.
   * ------------------------------------------------------------------------------------ */
  addCitiesToGame();

  const byCity = {};
  STATES.forEach((s) => s.cities.forEach((c) => { (byCity[c] ||= []).push(s.code); }));

  window.USStatesCities = {
    version: VERSION,
    states: STATES,
    flag: flagURI,
    byCity,
    stateForCity: (city) => stateOfCity[city] || (window.BitLifeTaxEngine && BitLifeTaxEngine.stateFor && BitLifeTaxEngine.stateFor(city)) || null,
    cities: () => STATES.reduce((a, s) => a.concat(s.cities), []),
  };
})();
