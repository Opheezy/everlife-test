(() => {
  "use strict";

  const globe = "world/globe.svg";
  const catalog = window.EverLifeWorldRegions;
  const countryIndex = Object.fromEntries(Object.entries(COUNTRIES).map(([code, [name, capital]]) => [code, { name, capital }]));
  const usAdmission = { DE:1787, PA:1787, NJ:1787, GA:1788, CT:1788, MA:1788, MD:1788, SC:1788, NH:1788, VA:1788, NY:1788, NC:1789, RI:1790, VT:1791, KY:1792, TN:1796, OH:1803, LA:1812, IN:1816, MS:1817, IL:1818, AL:1819, ME:1820, MO:1821, AR:1836, MI:1837, FL:1845, TX:1845, IA:1846, WI:1848, CA:1850, MN:1858, OR:1859, KS:1861, WV:1863, NV:1864, NE:1867, CO:1876, ND:1889, SD:1889, MT:1889, WA:1889, ID:1890, WY:1890, UT:1896, OK:1907, NM:1912, AZ:1912, AK:1959, HI:1959, DC:1791 };
  // Curated older settlements. Modern suburbs in the US reference list become available in the modern picker.
  const earlyUS = {
    AL:"Mobile|Huntsville|Montgomery:1819|Birmingham:1871", AK:"Sitka|Juneau:1880|Fairbanks:1901|Anchorage:1915", AZ:"Tucson|Phoenix:1867|Prescott:1864", AR:"Little Rock|Fort Smith", CA:"Los Angeles|San Diego|San Francisco|Sacramento:1848|San Jose", CO:"Denver:1858|Pueblo:1842|Colorado Springs:1871", CT:"Hartford|New Haven|New London|Stamford", DE:"Dover|Wilmington|New Castle", DC:"Washington, D.C.", FL:"St. Augustine|Pensacola|Tallahassee:1824|Miami:1896", GA:"Savannah|Augusta|Atlanta:1847", HI:"Honolulu|Hilo|Lahaina", ID:"Boise|Lewiston", IL:"Chicago:1833|Springfield:1821|Peoria|Kaskaskia|Cahokia|Galena:1826", IN:"Vincennes|Indianapolis:1821|Fort Wayne", IA:"Dubuque|Burlington|Des Moines:1843", KS:"Lawrence|Topeka|Wichita:1860", KY:"Louisville|Lexington|Frankfort|Bardstown", LA:"New Orleans|Baton Rouge|Natchitoches", ME:"Portland|Bangor|Augusta", MD:"Baltimore|Annapolis|Frederick", MA:"Boston|Salem|Plymouth|Cambridge|Worcester|Springfield", MI:"Detroit|Grand Rapids|Ann Arbor:1824", MN:"Saint Paul|Duluth|Minneapolis", MS:"Natchez|Vicksburg|Jackson:1821", MO:"St. Louis|St. Charles|Independence:1827", MT:"Helena|Missoula|Butte", NE:"Omaha|Lincoln:1856|Nebraska City", NV:"Carson City|Virginia City|Las Vegas:1905", NH:"Portsmouth|Concord|Dover", NJ:"Newark|Trenton|Princeton|Morristown", NM:"Santa Fe|Albuquerque|Las Cruces", NY:"New York|Albany|Buffalo:1801|Rochester:1817|Kingston", NC:"Raleigh|Wilmington|New Bern|Charlotte", ND:"Fargo|Bismarck|Grand Forks", OH:"Cincinnati|Marietta|Chillicothe|Cleveland:1796|Columbus:1812", OK:"Guthrie|Oklahoma City|Tulsa", OR:"Portland|Salem|Astoria|Oregon City", PA:"Philadelphia|Pittsburgh|Lancaster|Bethlehem|Harrisburg", RI:"Providence|Newport|Warwick", SC:"Charleston|Columbia|Georgetown", SD:"Sioux Falls|Deadwood|Yankton", TN:"Nashville|Knoxville|Memphis:1819|Jonesborough", TX:"San Antonio|Nacogdoches|Austin:1839|Houston:1836|Dallas:1841|Galveston:1839", UT:"Salt Lake City|Ogden|Provo", VT:"Burlington|Bennington|Montpelier", VA:"Richmond|Norfolk|Williamsburg|Alexandria|Charlottesville", WA:"Seattle|Olympia|Tacoma", WV:"Wheeling|Charleston|Harpers Ferry", WI:"Milwaukee|Madison|Green Bay", WY:"Cheyenne|Laramie",
  };
  const ca = [
    ["ON","Ontario",1867,"Toronto|Kingston|Ottawa:1855|London:1826"], ["QC","Quebec",1867,"Montréal|Quebec City|Trois-Rivières|Sherbrooke:1802"],
    ["NS","Nova Scotia",1867,"Halifax|Lunenburg|Sydney:1785"], ["NB","New Brunswick",1867,"Saint John|Fredericton|Moncton"],
    ["MB","Manitoba",1870,"Winnipeg|Brandon:1881|Portage la Prairie"], ["BC","British Columbia",1871,"Victoria|Vancouver:1886|New Westminster|Nanaimo"],
    ["PE","Prince Edward Island",1873,"Charlottetown|Summerside:1850"], ["SK","Saskatchewan",1905,"Regina|Saskatoon|Moose Jaw"],
    ["AB","Alberta",1905,"Edmonton|Calgary|Lethbridge"], ["NL","Newfoundland and Labrador",1949,"St. John's|Harbour Grace|Corner Brook:1923"],
    ["YT","Yukon",1898,"Dawson City|Whitehorse:1900"], ["NT","Northwest Territories",1870,"Fort Simpson|Fort Smith:1874|Yellowknife:1934"],
    ["NU","Nunavut",1999,"Iqaluit|Rankin Inlet|Cambridge Bay"],
  ];
  const germany = [
    ["BER","Berlin","Berlin"], ["SN","Saxony","Dresden|Leipzig|Chemnitz"], ["TH","Thuringia","Erfurt|Weimar|Jena"],
    ["BB","Brandenburg","Potsdam|Cottbus|Brandenburg an der Havel"], ["ST","Saxony-Anhalt","Magdeburg|Halle|Dessau"], ["MV","Mecklenburg-Vorpommern","Rostock|Schwerin|Stralsund"],
    ["BY","Bavaria","Munich|Nuremberg|Augsburg|Regensburg"], ["BW","Baden-Württemberg","Stuttgart|Karlsruhe|Freiburg|Mannheim|Heidelberg"],
    ["NW","North Rhine-Westphalia","Cologne|Düsseldorf|Bonn|Dortmund|Essen|Aachen"], ["HE","Hesse","Frankfurt|Wiesbaden|Kassel|Darmstadt"],
    ["NI","Lower Saxony","Hanover|Braunschweig|Göttingen|Osnabrück"], ["HH","Hamburg","Hamburg"], ["HB","Bremen","Bremen|Bremerhaven"],
    ["SH","Schleswig-Holstein","Kiel|Lübeck|Flensburg"], ["RP","Rhineland-Palatinate","Mainz|Trier|Koblenz"], ["SL","Saarland","Saarbrücken|Neunkirchen"],
  ];
  const east = new Set(["SN","TH","BB","ST","MV"]);
  const russia = [["MOW","Moscow","Moscow"],["SPE","Saint Petersburg","Saint Petersburg"],["NIZ","Nizhny Novgorod","Nizhny Novgorod"],["TA","Tatarstan","Kazan"],["SVE","Sverdlovsk","Yekaterinburg"],["OMS","Omsk","Omsk"],["TOM","Tomsk","Tomsk"],["NVS","Novosibirsk","Novosibirsk:1893"],["PRI","Primorsky","Vladivostok:1860"]];
  const ukraine = [["KY","Kyiv","Kyiv"],["KH","Kharkiv","Kharkiv"],["OD","Odesa","Odesa"],["LV","Lviv","Lviv"]];
  const belarus = [["MI","Minsk","Minsk"],["VI","Vitebsk","Vitebsk"],["HO","Gomel","Gomel"]];
  const extra = {
    gb: [["ENG","England","London|Manchester|Birmingham|Liverpool|Bristol|Leeds|Newcastle upon Tyne"],["SCT","Scotland","Edinburgh|Glasgow|Aberdeen|Dundee|Inverness"],["WLS","Wales","Cardiff|Swansea|Newport|Bangor"],["NIR","Northern Ireland","Belfast|Derry|Lisburn"]],
    fr: [["IDF","Île-de-France","Paris|Versailles"],["NOR","Normandy","Rouen|Caen|Le Havre"],["BRE","Brittany","Rennes|Brest|Saint-Malo"],["PAC","Provence-Alpes-Côte d’Azur","Marseille|Nice|Avignon"],["ARA","Auvergne-Rhône-Alpes","Lyon|Grenoble|Clermont-Ferrand"],["OCC","Occitanie","Toulouse|Montpellier|Nîmes"],["NAQ","Nouvelle-Aquitaine","Bordeaux|Limoges|Poitiers"],["GES","Grand Est","Strasbourg|Reims|Metz"],["HDF","Hauts-de-France","Lille|Amiens|Calais"],["PDL","Pays de la Loire","Nantes|Angers|Le Mans"],["CVL","Centre-Val de Loire","Orléans|Tours|Chartres"],["BFC","Bourgogne-Franche-Comté","Dijon|Besançon"],["COR","Corsica","Ajaccio|Bastia"]],
    jp: [["TK","Tokyo","Tokyo|Hachioji"],["OS","Osaka","Osaka|Sakai"],["KY","Kyoto","Kyoto|Uji"],["HK","Hokkaido","Sapporo|Hakodate|Asahikawa"],["KN","Kanagawa","Yokohama|Kawasaki|Kamakura"],["AI","Aichi","Nagoya|Toyota|Okazaki"],["HY","Hyogo","Kobe|Himeji"],["HR","Hiroshima","Hiroshima|Fukuyama"],["FK","Fukuoka","Fukuoka|Kitakyushu"],["OK","Okinawa","Naha|Okinawa City"]],
  };
  const sovietFrom = { ru:1922, ua:1922, by:1922, am:1922, az:1922, ge:1922, kz:1922, kg:1922, uz:1924, tm:1924, tj:1929, md:1940, ee:1940, lv:1940, lt:1940 };
  const modernSince = { cz:1993, sk:1993, ba:1992, me:2006, rs:2006, ss:2011, tl:2002, er:1993, mk:1991, hr:1991, si:1991, bd:1971, pk:1947, ae:1971 };
  const historicalCoverage = new Set(["us", "ca", "ru", "ua", "by", "de", "gb", "fr", "jp"]);
  const clean = name => String(name ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const aliases = { kiev:"kyiv", odessa:"odesa", saintpetersburg:"saintpetersburg", stpetersburg:"saintpetersburg", leningrad:"saintpetersburg", petrograd:"saintpetersburg", sverdlovsk:"yekaterinburg", gorky:"nizhnynovgorod", quebec:"quebeccity", washingtondc:"washingtondc" };
  for (const entries of Object.values(catalog.eraNames)) for (const [key,[,old]] of Object.entries(entries)) aliases[clean(old)] = key;
  const cityKey = city => aliases[clean(city)] || clean(city);
  const yearOf = person => person.birthYear + person.age;
  const escape = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"})[c]);
  const region = (country, code, name, cities, year) => ({
    country, code, id: `${country}:${code}`, name,
    cities: (typeof cities === "string" ? cities.split("|") : cities).flatMap(entry => {
      const [city, from] = entry.split(":");
      return !from || year >= +from ? [{ city, label: cityName(country, city, year) }] : [];
    }),
  });

  function cityName(country, city, year) {
    const rename = catalog.eraNames[country]?.[cityKey(city)];
    if (rename && year < rename[0]) return rename[1];
    if (country === "jp" && cityKey(city) === "tokyo" && year < 1868) return "Edo";
    if (country !== "ru") return city;
    switch (cityKey(city)) {
      case "saintpetersburg": return year < 1914 || year >= 1991 ? "Saint Petersburg" : year < 1924 ? "Petrograd" : "Leningrad";
      case "yekaterinburg": return year >= 1924 && year < 1991 ? "Sverdlovsk" : "Yekaterinburg";
      case "nizhnynovgorod": return year >= 1932 && year < 1990 ? "Gorky" : "Nizhny Novgorod";
      default: return city;
    }
  }

  function groupId(country, city, year, code) {
    const old = catalog.early(country, year).find(row => row[4].split("|").some(value => cityKey(value.split(":")[0]) === cityKey(city)));
    if (old) return old[2];
    if (country === "de" && year >= 1945 && year < 1949) return "germany-occupation";
    if (country === "pt" && year >= 1815 && year < 1822) return "portuguese-brazil";
    if (country === "ca") {
      if (year < 1867) return code === "NL" ? "newfoundland" : "british-na";
      if (code === "NL" && year < 1949) return "newfoundland";
      if (code === "PE" && year < 1873) return "british-na";
      if (code === "BC" && year < 1871) return "british-na";
    }
    if (country === "ru" && year < 1922) return year < 1917 ? "russian-empire" : "russian-transition";
    if (["ua", "by"].includes(country) && year < 1917 && cityKey(city) !== "lviv") return "russian-empire";
    if (sovietFrom[country] && year >= sovietFrom[country] && year < 1991 && !(country === "ua" && cityKey(city) === "lviv" && year < 1939)) return "ussr";
    if (country === "de" && year >= 1949 && year < 1990 && code) return code === "BER" ? "divided-berlin" : east.has(code) ? "east-germany" : "west-germany";
    return catalog.entity(country,year);
  }

  const historicalNames = {
    "british-na": "British North America", newfoundland: "Newfoundland", "russian-empire": "Russian Empire",
    "russian-transition": "Russia during the Revolution and Civil War", ussr: "Soviet Union",
    "east-germany": "East Germany", "west-germany": "West Germany", "divided-berlin": "Berlin (divided city)",
  };
  function placeName(id, year) {
    if (id === "gb" && year < 1801) return "Great Britain";
    if (id === "ru" && year >= 1991) return "Russia";
    if (id === "de" && year >= 1871 && year < 1918) return "German Empire";
    if (id === "ca" && year >= 1867 && year < 1931) return "Dominion of Canada";
    if (id === "russian-empire") return "Russian Empire";
    if (id === "sz" && year < 2018) return "Swaziland";
    if (id === "mk" && year < 2019) return "Republic of Macedonia";
    if (id === "bf" && year < 1984) return "Upper Volta";
    if (id === "bj" && year < 1975) return "Republic of Dahomey";
    if (id === "cd" && year >= 1971 && year < 1997) return "Zaire";
    if (id === "gb" && year >= 1801 && year < 1922) return "United Kingdom of Great Britain and Ireland";
    if (id === "germany-occupation") return "Allied-occupied Germany";
    if (id === "portuguese-brazil" && year >= 1815) return "United Kingdom of Portugal, Brazil and the Algarves";
    if (id === "east-pakistan") return year < 1955 ? "East Bengal (Pakistan)" : "East Pakistan";
    if (id === "nl" && year >= 1815 && year < 1830) return "United Kingdom of the Netherlands";
    if (id === "ar" && year < 1831) return "United Provinces of the Río de la Plata";
    if (id === "co" && year < 1831) return "Republic of Colombia (Gran Colombia)";
    if (id === "no" && year < 1905) return "Kingdom of Norway (union with Sweden)";
    return catalog.names[id] || historicalNames[id] || countryIndex[id]?.name || COUNTRIES[id]?.[0] || id;
  }
  const flagKeys = {"portuguese-brazil":"pt","brazil-empire":"br","mexican-empire":"mx","second-mexican-empire":"mx",ottoman:"tr","ottoman-egypt":"eg","khedivate-egypt":"eg","sultanate-egypt":"eg","kingdom-egypt":"eg","united-arab-republic":"eg","union-south-africa":"za","kingdom-romania":"ro","romanian-principalities":"ro","tsardom-bulgaria":"bg","bulgarian-principality":"bg",malaya:"my"};
  const modernFlagFrom = {us:1960,ca:1965,fr:2020,jp:1999,it:2006,es:1981,br:1992,mx:1968,kr:2011,pl:1980,ro:1989,bg:1990,eg:1984,za:1994,pt:1911,nl:1815,my:1963,ua:1992,ge:2004,lt:2004,kg:2023,ru:1993,de:1949,gb:1801,tr:1936,cn:1949,ir:1980,ma:1956,th:1917};
  function datedFlag(key, year) {
    return window.EverLifeFlagAlmanac?.[key]?.find(([from, until]) => year >= from && year < until)?.[2];
  }
  // Try the municipal and regional designs in order, using the same country flag as the country picker.
  function localFlag(place, area, candidate, year) {
    if (!area) return place.flag;
    const country = area.country, code = area.code.toLowerCase().replace(/^(ak|hi)-terr$/, "$1");
    const city = candidate?.city?.toLowerCase();
    const district = country + "-" + code;
    const slug = city?.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
    const cityArt = city && (datedFlag("city:"+country+":"+city,year) || datedFlag("@"+district+"-"+slug,year));
    return cityArt || datedFlag("@"+district, year) || place.flag;
  }
  function flag(id, year) {
    const dated = datedFlag(id, year);
    if (dated) return dated;
    const key = flagKeys[id] || id;
    if (year >= (modernFlagFrom[key] ?? Infinity) && countryIndex[key]) return "flags/"+key+".png";
    if (key === "de" && year >= 1935 && year < 1945) return globe;
    const row = (window.EverLifeWorldFlags[key] || []).filter(([from]) => year >= from).at(-1);
    if (row?.[1]) return "world/flags/"+row[1];
    if (id === "siam" && year >= 1917) return "flags/th.png";
    if (id === "russian-empire" && year >= 1858 && year < 1896) return "world/flags/imperial-russia.svg";
    if (id === "habsburg") return "world/flags/habsburg.svg";
    if (id === "de" && year >=1871 && year <1919) return "world/flags/german-empire.svg";
    if (id === "de" && year >=1919 && year <1933) return "flags/de.png";
    if (id === "ussr" && year >= 1922) return "world/soviet.svg";
    if (key === "ussr") return "world/soviet.svg";
    if (id === "west-germany") return "flags/de.png";
    if (id === "czechoslovakia" && year >= 1920) return "flags/cz.png";
    if (id === "russian-empire" && (year < 1858 || year >= 1896)) return "flags/ru.png";
    if (["british-na","newfoundland","colonial-australia","cape-colony","british-india"].includes(id) && year >= 1801) return "flags/gb.png";
    if (id === "dutch-east-indies") return "flags/nl.png";
    if (id === "republic-china" && year >= 1928) return "flags/tw.png";
    if (id === "ru" && year >= 1991) return "flags/ru.png";
    if (row || !countryIndex[id] || year < (modernFlagFrom[key] ?? 1900)) return globe;
    return "flags/"+id+".png";
  }

  function subdivisions(country, year) {
    if (country === "us") {
      const rows = (window.USStatesCities?.states || []).filter(item => year >= usAdmission[item.code]).map(item =>
        region(country, item.code, item.name, year < 1980 ? earlyUS[item.code] : [...new Set([...item.cities, ...earlyUS[item.code].split("|").map(name => name.split(":")[0])])], year));
      if (year >= 1812 && year < 1821) rows.push(region(country,"MO-TERR","Missouri Territory","St. Louis|St. Charles",year));
      if (year >= 1809 && year < 1818) rows.push(region(country,"IL-TERR","Illinois Territory","Kaskaskia|Cahokia|Peoria",year));
      if (year < 1803) rows.push(region(country, "NW-TERR", "Northwest Territory", "Cincinnati|Marietta|Chillicothe|Cleveland", year));
      if (year >= 1867 && year < 1959) rows.push(region(country, "AK-TERR", year < 1884 ? "Alaska" : year < 1912 ? "District of Alaska" : "Alaska Territory", earlyUS.AK, year));
      if (year >= 1900 && year < 1959) rows.push(region(country, "HI-TERR", "Territory of Hawaii", earlyUS.HI, year));
      return rows;
    }
    if (country === "ca") {
      return ca.filter(([code, , from]) => year >= from || ["ON", "QC", "NS", "NB", "PE", "NL"].includes(code) || (code === "BC" && year >= 1858)).map(([code, current, from, cities]) => {
        let name = current;
        if (year < 1867 && code === "ON") name = year < 1841 ? "Upper Canada" : "Canada West";
        if (year < 1867 && code === "QC") name = year < 1841 ? "Lower Canada" : "Canada East";
        if (year < 2001 && code === "NL") name = "Newfoundland";
        return region(country, code, name, cities, year);
      });
    }
    const early = catalog.early(country,year).map(row => region(country,row[2],row[3],row[4],year));
    if (early.length && !(country === "it" && year >= 1861)) return early;
    const records = {de:germany,ru:russia,ua:ukraine,by:belarus}[country] || extra[country] || catalog.regions[country];
    if (!records) return early;
    const threshold = {fr:2016,jp:1871,ru:1992,by:1991,ua:1991,de:1949,...catalog.regionsFrom}[country] || 0;
    const rows = records.filter(([code,,,from=0,end=Infinity]) => year>=from && year<end && !(country==="gb" && code==="NIR" && year<1921))
      .map(([code,name,cities])=>region(country,code,country==="au" && code==="TAS" && year<1856 ? "Van Diemen’s Land" : name,cities,year));
    if (year < threshold) {
      const cities = [...new Set(rows.flatMap(row=>row.cities.map(place=>place.city)))];
      return [...early,region(country,"cities","Cities",cities,year)];
    }
    return [...early,...rows];
  }

  function countries(year) {
    const byId = new Map();
    for (const [country, { capital }] of Object.entries(countryIndex)) {
      const soviet = year >= sovietFrom[country] && year < 1991;
      const hasEarly = catalog.early(country,year).length > 0;
      if (!hasEarly && !soviet && !historicalCoverage.has(country) && year < (catalog.start[country] ?? Math.max(1980,modernSince[country] || 0))) continue;
      if (!hasEarly && country==="de" && year<1871) continue;
      if (year < 1922 && ["ua", "by"].includes(country) && year >= 1917) continue;
      const records = subdivisions(country, year);
      const groups = records.length ? records : [region(country, "cities", "Cities", soviet ? [capital] : CITIES[country] || [capital], year)];
      for (const area of groups) {
        for (const candidate of area.cities) {
          if (country === "ua" && cityKey(candidate.city) === "lviv" && year < 1939) continue;
          const id = groupId(country, candidate.city, year, area.code);
          if (!byId.has(id)) byId.set(id, { id, country, name: placeName(id, year), flag: flag(id, year), regions: new Map() });
          const group = byId.get(id);
          const republic = {ru:"Russian SFSR",ua:"Ukrainian SSR",by:"Byelorussian SSR"}[country] || countryIndex[country].name;
          const name = id === "ussr" ? republic : id === "portuguese-brazil" && year>=1815 && area.code==="cities" ? (country==="br"?"Brazil":"Portugal") : area.code === "cities" && ["british-india","czechoslovakia","russian-empire"].includes(id) ? area.cities[0].label : area.name;
          if (!group.regions.has(area.id)) group.regions.set(area.id, { ...area, name, cities: [] });
          group.regions.get(area.id).cities.push(candidate);
        }
      }
    }
    return [...byId.values()].map(group => ({ ...group, regions: [...group.regions.values()].sort((a, b) => a.name.localeCompare(b.name)) })).sort((a,b) => a.name.localeCompare(b.name));
  }

  function selection(group, area = group?.regions[0], candidate = area?.cities[0]) {
    if (!group || !area || !candidate) return null;
    return { country: area.country, city: candidate.city, worldRegion: area.id, name: group.name, id: group.id,
      usState: area.country === "us" && Object.hasOwn(usAdmission, area.code) ? area.code : null };
  }
  function find(groups, country, city, requestedRegion) {
    const key = cityKey(city);
    for (const exactRegion of requestedRegion ? [true, false] : [false]) {
      for (const group of groups) for (const area of group.regions) {
        if (area.country !== country || (exactRegion && area.id !== requestedRegion)) continue;
        const candidate = area.cities.find(entry => cityKey(entry.city) === key);
        if (candidate) return selection(group, area, candidate);
      }
    }
    return null;
  }

  function location(person, year = yearOf(person)) {
    const country = person.country;
    if (!COUNTRIES[country]) return null;
    const city = person.city || COUNTRIES[country][1];
    const matches = subdivisions(country, year).filter(area => area.cities.some(candidate => cityKey(candidate.city) === cityKey(city)));
    const area = matches.find(item => item.id === person.worldRegion) || matches[0];
    const id = groupId(country, city, year, area?.code);
    return { id, localFlag: localFlag({flag:flag(id,year)}, area, {city}, year), name: placeName(id, year), city: cityName(country, city, year), region: area?.code === "cities" ? null : area?.name,
      flag: flag(id, year), usState: country === "us" && area && Object.hasOwn(usAdmission, area.code) ? area.code : null };
  }
  function locationText(place) {
    const area = place?.region;
    return [...new Set([place?.city, area, place?.name].filter(Boolean))].join(", ");
  }
  function refreshFlag(person) {
    const place = location(person);
    const image = document.querySelector(".phone > .profile .pflag");
    if (!place || !image) return;
    if (image.getAttribute("src") !== place.flag) image.src = place.flag;
    image.alt = place.name;
    image.title = locationText(place);
  }

  const events = [
    ...catalog.transitions,
    [1818,"convention-1818","Britain and the United States agree on a boundary along the 49th parallel from the Lake of the Woods to the Rocky Mountains",["us","ca","gb"]],
    [1803,"ohio","Ohio becomes the 17th state of the United States", ["us"]],
    [1850,"california","California joins the United States", ["us"]],
    [1867,"confederation","Confederation creates the Dominion of Canada",["ca"]],
    [1871,"german-empire","German states unite in the German Empire",["de"]],
    [1914,"ww1-start","War breaks out in Europe",null],
    [1917,"russian-revolution","Revolution brings down the Russian monarchy",["ru","ua","by"]],
    [1918,"armistice","Armistice ends fighting on the Western Front",null],
    [1922,"ussr-formed","Treaty establishes the Soviet Union",null],
    [1929,"market-crash","Wall Street crashes as the Depression begins",null],
    [1939,"ww2-start","Germany invades Poland and Britain and France declare war",null],
    [1945,"ww2-end","The Second World War ends",null],
    [1947,"partition","British India is partitioned and India and Pakistan become independent",null],
    [1949,"german-division","East and West Germany are established",null],
    [1949,"newfoundland","Newfoundland joins Canada",["ca"]],
    [1959,"us-statehood","Alaska and Hawaii become the 49th and 50th U.S. states",["us"]],
    [1969,"moon-landing","Apollo 11 lands on the Moon",null],
    [1989,"berlin-wall","The Berlin Wall opens after protests in East Germany",null],
    [1990,"reunification","East and West Germany reunite",null],
    [1991,"soviet-dissolution","The Soviet Union dissolves as its republics become independent",null],
    [1999,"nunavut","Nunavut becomes Canada's newest territory",["ca"]],
  ].sort((a,b)=>a[0]-b[0]);
  function headlines(person, year = yearOf(person)) {
    const curated = events.filter(([date, , , affected]) => date === year && (!affected || affected.includes(person.country)))
      .map(([, id, t]) => ({ id, y: year, t, historical: true }));
    const related = window.FL_TIMELINE?.eventsAt(year, person.country) || [];
    if (!curated.length && related.length) curated.push(...[...related].sort((a, b) => b.w - a.w).slice(0, 2)
      .map(event => ({ y: year, t: event.t, historical: true })));
    return curated;
  }
  function localStory(person, year) {
    const before = location(person, year - 1);
    const after = location(person, year);
    if (!before || !after) return null;
    if (before.id !== after.id || before.name !== after.name) return `The newspaper announced that ${after.city} was now in ${after.name}. My home was still in the same place.`;
    if (before.city !== after.city) return `Our town's name changed from ${before.city} to ${after.city}.`;
    if (person.country === "us") {
      const stateCode = after.usState;
      if (stateCode && stateCode !== "DC" && usAdmission[stateCode] === year) return `I read that ${after.region} had become a U.S. state.`;
    }
    return null;
  }
  function newsArchive(person, year = yearOf(person)) {
    return events.filter(([date, , , affected]) => date >= person.birthYear && date <= year && (!affected || affected.includes(person.country)))
      .map(([y, id, t]) => ({ y, id, t }));
  }
  window.EverLifeWorld = { countries, selection, find, location, localFlag, locationText, escape, refreshFlag, headlines, localStory, newsArchive, yearOf };
})();


