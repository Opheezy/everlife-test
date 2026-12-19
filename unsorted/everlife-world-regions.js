(() => {
  "use strict";

  // IDs are stable. Historical displays can change without renaming a saved city or region.
  const regions = {
    au: [["NSW","New South Wales","Sydney|Newcastle:1804|Wollongong:1816|Bathurst:1815"],["TAS","Tasmania","Hobart:1804|Launceston:1806|Devonport:1890",1825],["WA","Western Australia","Perth:1829|Fremantle:1829|Albany:1826|Bunbury:1836",1829],["SA","South Australia","Adelaide:1836|Mount Gambier:1854|Port Augusta:1852",1836],["VIC","Victoria","Melbourne:1835|Geelong:1838|Ballarat:1851|Bendigo:1851",1851],["QLD","Queensland","Brisbane:1825|Townsville:1865|Cairns:1876|Toowoomba:1850",1859],["NT","Northern Territory","Darwin:1869|Alice Springs:1872|Katherine:1872",1911],["ACT","Australian Capital Territory","Canberra:1913",1911]],
    nz: [["AKL","Auckland","Auckland:1840"],["WGN","Wellington","Wellington:1840|Lower Hutt:1840"],["CAN","Canterbury","Christchurch:1850|Timaru:1853"],["OTA","Otago","Dunedin:1848|Queenstown:1862"],["WKO","Waikato","Hamilton:1864|Cambridge:1864"],["BOP","Bay of Plenty","Tauranga:1838|Rotorua:1880"],["HKB","Hawke's Bay","Napier:1854|Hastings:1873"],["MWT","Manawatū-Whanganui","Palmerston North:1866|Whanganui"],["STL","Southland","Invercargill:1856"],["NSN","Nelson","Nelson:1841"]],
    mx: [["CMX","Mexico City","Mexico City"],["JAL","Jalisco","Guadalajara|Puerto Vallarta:1851|Tlaquepaque"],["NLE","Nuevo León","Monterrey|Guadalupe"],["YUC","Yucatán","Mérida|Valladolid"],["VER","Veracruz","Veracruz|Xalapa|Orizaba"],["PUE","Puebla","Puebla|Tehuacán|Cholula"],["GUA","Guanajuato","Guanajuato|León|San Miguel de Allende"],["MEX","State of Mexico","Toluca|Texcoco"],["OAX","Oaxaca","Oaxaca de Juárez|Juchitán"],["SIN","Sinaloa","Culiacán|Mazatlán"],["CHH","Chihuahua","Chihuahua|Ciudad Juárez"],["BCN","Baja California","Tijuana:1889|Mexicali:1903|Ensenada"],["ROO","Quintana Roo","Cancún:1970|Chetumal:1898|Cozumel"],["SON","Sonora","Hermosillo|Guaymas"],["CHP","Chiapas","San Cristóbal de las Casas|Tuxtla Gutiérrez"],["MICH","Michoacán","Morelia|Pátzcuaro|Uruapan"]],
    br: [["SP","São Paulo","São Paulo|Santos|Campinas"],["RJ","Rio de Janeiro","Rio de Janeiro|Niterói|Petrópolis:1843"],["BA","Bahia","Salvador|Ilhéus|Feira de Santana"],["MG","Minas Gerais","Ouro Preto|Diamantina|Belo Horizonte:1897"],["PE","Pernambuco","Recife|Olinda|Caruaru"],["RS","Rio Grande do Sul","Porto Alegre|Pelotas|Rio Grande"],["PR","Paraná","Curitiba|Paranaguá|Londrina:1934"],["AM","Amazonas","Manaus|Parintins"],["PA","Pará","Belém|Santarém"],["CE","Ceará","Fortaleza|Sobral"],["MA","Maranhão","São Luís|Caxias"],["GO","Goiás","Goiás|Goiânia:1933"],["DF","Federal District","Brasília:1960",1960],["SC","Santa Catarina","Florianópolis|Joinville:1851"],["ES","Espírito Santo","Vitória|Vila Velha"],["MT","Mato Grosso","Cuiabá|Cáceres"]],
    in: [["DL","Delhi","Delhi|New Delhi:1931"],["MH","Maharashtra","Mumbai|Pune|Nagpur"],["WB","West Bengal","Kolkata|Howrah|Darjeeling"],["TN","Tamil Nadu","Chennai|Madurai|Coimbatore"],["KA","Karnataka","Bengaluru|Mysuru|Mangaluru"],["GJ","Gujarat","Ahmedabad|Surat|Vadodara"],["RJ","Rajasthan","Jaipur|Jodhpur|Udaipur",1947],["UP","Uttar Pradesh","Lucknow|Agra|Varanasi|Kanpur"],["PB","Punjab","Amritsar|Ludhiana|Jalandhar"],["KL","Kerala","Kochi|Thiruvananthapuram|Kozhikode",1947],["BR","Bihar","Patna|Gaya"],["AS","Assam","Guwahati|Dibrugarh"],["OD","Odisha","Cuttack|Bhubaneswar"],["AP","Andhra Pradesh","Visakhapatnam|Vijayawada|Hyderabad",1947,2014],["AP","Andhra Pradesh","Visakhapatnam|Vijayawada",2014],["TS","Telangana","Hyderabad|Warangal",2014]],
    pk: [["PB","Punjab","Lahore|Rawalpindi|Multan"],["SD","Sindh","Karachi|Hyderabad|Sukkur"],["KP","Khyber Pakhtunkhwa","Peshawar|Abbottabad"],["BA","Balochistan","Quetta|Gwadar",1947],["IS","Islamabad Capital Territory","Islamabad:1960",1960]],
    bd: [["DA","Dhaka Division","Dhaka|Narayanganj"],["CH","Chattogram Division","Chattogram|Cumilla"],["KH","Khulna Division","Khulna|Jashore"],["SY","Sylhet Division","Sylhet|Sunamganj"],["RA","Rajshahi Division","Rajshahi|Bogura"]],
    cn: [["BJ","Beijing","Beijing"],["SH","Shanghai","Shanghai"],["TJ","Tianjin","Tianjin"],["GD","Guangdong","Guangzhou|Foshan|Shantou|Shenzhen:1979"],["ZJ","Zhejiang","Hangzhou|Ningbo|Wenzhou"],["JS","Jiangsu","Nanjing|Suzhou|Yangzhou"],["SC","Sichuan","Chengdu|Leshan"],["CQ","Chongqing","Chongqing",1997],["SC","Sichuan","Chongqing",1800,1997],["HB","Hubei","Wuhan|Yichang"],["HN","Hunan","Changsha|Changde"],["SD","Shandong","Jinan|Qingdao:1891|Yantai"],["SN","Shaanxi","Xi'an|Yan'an"],["FJ","Fujian","Fuzhou|Xiamen|Quanzhou"],["YN","Yunnan","Kunming|Dali"],["LN","Liaoning","Shenyang|Dalian:1899"],["HE","Hebei","Baoding|Tangshan|Shijiazhuang:1905"]],
    kr: [["SEO","Seoul","Seoul"],["BUS","Busan","Busan"],["INC","Incheon","Incheon"],["DAE","Daegu","Daegu"],["GG","Gyeonggi","Suwon|Seongnam:1973"],["GW","Gangwon","Chuncheon|Gangneung"],["JN","South Jeolla","Mokpo|Yeosu"],["GB","North Gyeongsang","Gyeongju|Andong|Pohang"],["JJ","Jeju","Jeju City|Seogwipo"]],
    kp: [["PYO","Pyongyang","Pyongyang"],["SH","South Hwanghae","Haeju"],["NH","North Hwanghae","Sariwon"],["NHG","North Hamgyong","Chongjin"],["SHG","South Hamgyong","Hamhung"],["GW","Kangwon","Wonsan"]],
    it: [["LAZ","Lazio","Rome|Viterbo|Tivoli",1870],["LOM","Lombardy","Milan|Bergamo|Brescia|Como"],["PIE","Piedmont","Turin|Novara|Asti"],["VEN","Veneto","Venice|Verona|Padua",1866],["TOS","Tuscany","Florence|Pisa|Siena|Livorno"],["EMR","Emilia-Romagna","Bologna|Parma|Modena|Ravenna"],["CAM","Campania","Naples|Salerno|Caserta"],["SIC","Sicily","Palermo|Catania|Messina|Syracuse"],["SAR","Sardinia","Cagliari|Sassari|Alghero"],["PUG","Apulia","Bari|Lecce|Taranto"],["LIG","Liguria","Genoa|La Spezia|Savona"],["UMB","Umbria","Perugia|Terni|Assisi"]],
    es: [["MD","Community of Madrid","Madrid|Alcalá de Henares"],["CT","Catalonia","Barcelona|Girona|Tarragona|Lleida"],["AN","Andalusia","Seville|Málaga|Granada|Córdoba|Cádiz"],["VC","Valencian Community","Valencia|Alicante|Castellón"],["GA","Galicia","Santiago de Compostela|A Coruña|Vigo"],["PV","Basque Country","Bilbao|San Sebastián|Vitoria-Gasteiz"],["AR","Aragon","Zaragoza|Huesca|Teruel"],["CL","Castile and León","Valladolid|Burgos|Salamanca|León"],["CM","Castilla-La Mancha","Toledo|Albacete|Cuenca"],["CN","Canary Islands","Las Palmas|Santa Cruz de Tenerife"],["IB","Balearic Islands","Palma|Ibiza Town"],["AS","Asturias","Oviedo|Gijón"],["NC","Navarre","Pamplona"],["MC","Region of Murcia","Murcia|Cartagena"],["EX","Extremadura","Mérida|Cáceres|Badajoz"],["CB","Cantabria","Santander"],["RI","La Rioja","Logroño"]],
    pt: [["LIS","Lisbon District","Lisbon|Sintra|Cascais"],["POR","Porto District","Porto|Vila Nova de Gaia|Amarante"],["BRA","Braga District","Braga|Guimarães"],["COI","Coimbra District","Coimbra|Figueira da Foz"],["FAR","Faro District","Faro|Lagos|Tavira"],["EVO","Évora District","Évora|Estremoz"],["MA","Madeira","Funchal|Câmara de Lobos"],["AC","Azores","Ponta Delgada|Angra do Heroísmo|Horta"]],
    nl: [["NH","North Holland","Amsterdam|Haarlem|Alkmaar"],["ZH","South Holland","The Hague|Rotterdam|Leiden|Delft"],["UT","Utrecht","Utrecht|Amersfoort"],["NB","North Brabant","Eindhoven|Breda|Tilburg"],["GE","Gelderland","Arnhem|Nijmegen|Apeldoorn"],["OV","Overijssel","Zwolle|Deventer|Enschede"],["FR","Friesland","Leeuwarden|Sneek"],["GR","Groningen","Groningen|Delfzijl"],["ZE","Zeeland","Middelburg|Vlissingen"],["LI","Limburg","Maastricht|Venlo"],["DR","Drenthe","Assen|Emmen"],["FL","Flevoland","Lelystad:1967|Almere:1976",1986]],
    be: [["BRU","Brussels-Capital Region","Brussels"],["VLG","Flanders","Antwerp|Ghent|Bruges|Leuven|Hasselt"],["WAL","Wallonia","Liège|Namur|Charleroi|Mons|Arlon"]],
    ch: [["ZH","Zürich","Zürich|Winterthur"],["BE","Bern","Bern|Biel|Thun"],["VD","Vaud","Lausanne|Montreux"],["GE","Geneva","Geneva"],["BS","Basel-Stadt","Basel"],["TI","Ticino","Lugano|Bellinzona|Locarno"],["LU","Lucerne","Lucerne"],["SG","St. Gallen","St. Gallen|Rapperswil"],["VS","Valais","Sion|Martigny"],["GR","Graubünden","Chur|Davos"]],
    at: [["W","Vienna","Vienna"],["NO","Lower Austria","St. Pölten|Krems|Wiener Neustadt"],["OO","Upper Austria","Linz|Wels|Steyr"],["S","Salzburg","Salzburg|Hallein"],["ST","Styria","Graz|Leoben"],["T","Tyrol","Innsbruck|Kufstein"],["K","Carinthia","Klagenfurt|Villach"],["V","Vorarlberg","Bregenz|Dornbirn"],["B","Burgenland","Eisenstadt|Rust",1921]],
    se: [["ST","Stockholm County","Stockholm|Södertälje"],["VG","Västra Götaland County","Gothenburg|Borås|Skövde"],["SK","Skåne County","Malmö|Lund|Helsingborg"],["UP","Uppsala County","Uppsala|Enköping"],["OR","Örebro County","Örebro|Karlskoga"],["VB","Västerbotten County","Umeå|Skellefteå"],["NB","Norrbotten County","Luleå|Kiruna:1900"],["OG","Östergötland County","Linköping|Norrköping"],["JL","Jönköping County","Jönköping|Värnamo"]],
    no: [["OS","Oslo","Oslo"],["AK","Akershus","Lillestrøm|Sandvika"],["VE","Vestland","Bergen|Førde"],["RO","Rogaland","Stavanger|Haugesund"],["TR","Trøndelag","Trondheim|Steinkjer"],["NN","Nordland","Bodø|Narvik"],["TM","Troms","Tromsø|Harstad"],["AG","Agder","Kristiansand|Arendal"]],
    dk: [["HC","Capital Region","Copenhagen|Frederiksberg|Helsingør"],["SJ","Region Zealand","Roskilde|Næstved"],["SD","Region of Southern Denmark","Odense|Esbjerg|Kolding"],["MJ","Central Denmark Region","Aarhus|Randers|Viborg"],["NJ","North Denmark Region","Aalborg|Hjørring"]],
    fi: [["UU","Uusimaa","Helsinki|Espoo|Porvoo"],["VS","Southwest Finland","Turku|Naantali"],["PI","Pirkanmaa","Tampere|Nokia"],["PS","North Savo","Kuopio|Iisalmi"],["PO","North Ostrobothnia","Oulu|Raahe"],["LA","Lapland","Rovaniemi|Kemi"],["KS","Central Finland","Jyväskylä|Jämsä"],["AL","Åland","Mariehamn:1861"]],
    pl: [["MZ","Masovian","Warsaw|Płock|Radom"],["MA","Lesser Poland","Kraków|Tarnów|Nowy Sącz"],["WP","Greater Poland","Poznań|Kalisz|Gniezno"],["LO","Łódź","Łódź|Piotrków Trybunalski"],["SL","Silesian","Katowice|Częstochowa|Gliwice"],["DS","Lower Silesian","Wrocław|Legnica",1945],["PM","Pomeranian","Gdańsk|Gdynia",1945],["LU","Lublin","Lublin|Zamość"],["PK","Subcarpathian","Rzeszów|Przemyśl"],["PD","Podlaskie","Białystok|Łomża"]],
    cz: [["PR","Prague","Prague"],["JM","South Moravian","Brno|Znojmo"],["MS","Moravian-Silesian","Ostrava|Opava"],["JC","South Bohemian","České Budějovice|Český Krumlov"],["PL","Plzeň","Plzeň|Klatovy"],["OL","Olomouc","Olomouc|Přerov"],["LB","Liberec","Liberec|Jablonec nad Nisou"]],
    sk: [["BA","Bratislava Region","Bratislava|Pezinok"],["KI","Košice Region","Košice|Michalovce"],["PO","Prešov Region","Prešov|Poprad"],["NR","Nitra Region","Nitra|Komárno"],["ZA","Žilina Region","Žilina|Martin"],["BB","Banská Bystrica Region","Banská Bystrica|Zvolen"],["TT","Trnava Region","Trnava|Piešťany"],["TC","Trenčín Region","Trenčín|Prievidza"]],
    tr: [["IST","Istanbul Province","Istanbul"],["ANK","Ankara Province","Ankara|Beypazarı"],["IZM","İzmir Province","İzmir|Çeşme"],["BUR","Bursa Province","Bursa|İnegöl"],["ANT","Antalya Province","Antalya|Alanya"],["KON","Konya Province","Konya|Akşehir"],["ADA","Adana Province","Adana|Kozan"],["ERZ","Erzurum Province","Erzurum"],["DIY","Diyarbakır Province","Diyarbakır"],["TRB","Trabzon Province","Trabzon"],["SAM","Samsun Province","Samsun|Bafra"]],
    gr: [["ATT","Attica","Athens|Piraeus"],["CM","Central Macedonia","Thessaloniki|Serres",1912],["CR","Crete","Heraklion|Chania",1913],["PG","Peloponnese","Tripoli|Kalamata|Nafplio"],["WG","Western Greece","Patras|Pyrgos"],["TH","Thessaly","Larissa|Volos",1881],["EP","Epirus","Ioannina|Preveza",1913],["II","Ionian Islands","Corfu|Zakynthos",1864]],
    ro: [["B","Bucharest","Bucharest"],["CJ","Cluj County","Cluj-Napoca|Turda",1918],["IS","Iași County","Iași|Pașcani"],["CT","Constanța County","Constanța|Mangalia",1878],["BV","Brașov County","Brașov|Făgăraș",1918],["TM","Timiș County","Timișoara|Lugoj",1919],["PH","Prahova County","Ploiești|Sinaia"]],
    bg: [["SFC","Sofia City","Sofia"],["PDV","Plovdiv Province","Plovdiv|Asenovgrad"],["VAR","Varna Province","Varna"],["BGS","Burgas Province","Burgas|Nessebar"],["RSE","Ruse Province","Ruse"],["VTR","Veliko Tarnovo Province","Veliko Tarnovo"]],
    eg: [["C","Cairo Governorate","Cairo|Helwan"],["ALX","Alexandria Governorate","Alexandria"],["GZ","Giza Governorate","Giza"],["LX","Luxor Governorate","Luxor"],["ASN","Aswan Governorate","Aswan|Edfu"],["PTS","Port Said Governorate","Port Said:1859"],["SUZ","Suez Governorate","Suez"],["SN","North Sinai Governorate","El Arish"]],
    za: [["WC","Western Cape","Cape Town|Stellenbosch|Paarl"],["EC","Eastern Cape","Gqeberha|East London|Makhanda"],["NC","Northern Cape","Kimberley|Upington"],["GT","Gauteng","Johannesburg|Pretoria|Soweto:1930"],["KZN","KwaZulu-Natal","Durban|Pietermaritzburg"],["FS","Free State","Bloemfontein|Welkom:1947"],["MP","Mpumalanga","Mbombela|eMalahleni"],["LP","Limpopo","Polokwane|Tzaneen"],["NW","North West","Rustenburg|Mahikeng"]],
    ng: [["LA","Lagos State","Lagos|Ikeja"],["FC","Federal Capital Territory","Abuja:1980",1976],["OY","Oyo State","Ibadan|Ogbomoso"],["KN","Kano State","Kano"],["KD","Kaduna State","Kaduna|Zaria"],["RI","Rivers State","Port Harcourt"],["EN","Enugu State","Enugu|Nsukka",1991],["ED","Edo State","Benin City|Auchi",1991]],
    gh: [["GA","Greater Accra","Accra|Tema"],["AH","Ashanti","Kumasi|Obuasi"],["NR","Northern Region","Tamale|Yendi"],["CP","Central Region","Cape Coast|Elmina"],["WP","Western Region","Sekondi-Takoradi|Tarkwa"],["TV","Volta Region","Ho|Keta"]],
    ke: [["NRB","Nairobi County","Nairobi"],["MSA","Mombasa County","Mombasa"],["KSM","Kisumu County","Kisumu"],["NKR","Nakuru County","Nakuru|Naivasha"],["UG","Uasin Gishu County","Eldoret"],["KBU","Kiambu County","Thika|Kiambu"]],
    id: [["JK","Jakarta","Jakarta"],["JB","West Java","Bandung|Bogor|Cirebon"],["JT","Central Java","Semarang|Surakarta|Magelang"],["JI","East Java","Surabaya|Malang|Kediri"],["YO","Yogyakarta","Yogyakarta"],["BA","Bali","Denpasar|Singaraja"],["SU","North Sumatra","Medan|Binjai"],["SS","South Sumatra","Palembang"],["SN","South Sulawesi","Makassar|Parepare"]],
    my: [["KUL","Kuala Lumpur","Kuala Lumpur"],["SGR","Selangor","Shah Alam|Klang|Petaling Jaya"],["PNG","Penang","George Town|Butterworth"],["JHR","Johor","Johor Bahru|Muar"],["PRK","Perak","Ipoh|Taiping"],["KDH","Kedah","Alor Setar|Sungai Petani"],["MLK","Melaka","Malacca City"],["SBH","Sabah","Kota Kinabalu|Sandakan",1963],["SWK","Sarawak","Kuching|Sibu|Miri",1963]],
    ar: [["CABA","Buenos Aires City","Buenos Aires"],["BA","Buenos Aires Province","La Plata:1882|Mar del Plata:1874|Bahía Blanca"],["CB","Córdoba Province","Córdoba|Río Cuarto"],["SF","Santa Fe Province","Santa Fe|Rosario"],["MZ","Mendoza Province","Mendoza|San Rafael"],["TU","Tucumán Province","San Miguel de Tucumán"],["SA","Salta Province","Salta|Orán"],["RN","Río Negro Province","Viedma|Bariloche:1902"],["CH","Chubut Province","Rawson:1865|Puerto Madryn:1865"]],
    cl: [["RM","Santiago Metropolitan Region","Santiago|Puente Alto"],["VS","Valparaíso Region","Valparaíso|Viña del Mar:1874"],["BI","Biobío Region","Concepción|Talcahuano|Los Ángeles"],["AN","Antofagasta Region","Antofagasta|Calama",1879],["CO","Coquimbo Region","La Serena|Coquimbo"],["LL","Los Lagos Region","Puerto Montt:1853|Osorno"],["MA","Magallanes Region","Punta Arenas:1848"]],
    co: [["DC","Bogotá Capital District","Bogotá"],["ANT","Antioquia","Medellín|Rionegro"],["VAC","Valle del Cauca","Cali|Buenaventura"],["ATL","Atlántico","Barranquilla|Soledad"],["BOL","Bolívar","Cartagena|Magangué"],["SAN","Santander","Bucaramanga|Socorro"],["MAG","Magdalena","Santa Marta|Ciénaga"]],
    pe: [["LIM","Lima","Lima|Huacho"],["CAL","Callao","Callao"],["ARE","Arequipa","Arequipa|Mollendo"],["CUS","Cusco","Cusco|Sicuani"],["LAL","La Libertad","Trujillo|Pacasmayo"],["PIU","Piura","Piura|Paita"],["PUN","Puno","Puno|Juliaca"],["JUN","Junín","Huancayo|Tarma"]],
  };

  const start = { au:1800,nz:1840,mx:1800,br:1800,in:1858,pk:1858,bd:1858,cn:1800,kr:1948,kp:1948,it:1861,es:1800,pt:1800,nl:1800,be:1830,ch:1815,at:1804,se:1800,no:1814,dk:1800,fi:1917,pl:1918,cz:1918,sk:1918,tr:1800,gr:1830,ro:1862,bg:1878,eg:1844,za:1910,ng:1960,gh:1957,ke:1963,id:1800,my:1957,ar:1816,cl:1818,co:1819,pe:1821,il:1948,ie:1922,sg:1965,ph:1946,tw:1949 };
  const regionsFrom = { nz:1989,mx:1917,br:1891,in:1956,pk:2010,bd:1971,cn:1949,kr:1996,kp:1954,it:1948,es:1983,pt:1835,nl:1840,be:1989,ch:1815,at:1921,se:1999,no:2024,dk:2007,fi:1998,pl:1999,cz:2000,sk:1996,tr:1923,gr:2011,ro:1968,bg:1999,eg:2019,za:1994,ng:1996,gh:2019,ke:2013,id:1950,my:1963,ar:1958,cl:1980,co:1991,pe:2002 };

  const transitions = [
    [1816,"argentina-independence","The Congress of Tucumán declares independence",["ar"]],
    [1821,"mexico-independence","Mexico gains independence from Spain",["mx","es"]],
    [1822,"brazil-independence","Brazil declares independence from Portugal",["br","pt"]],
    [1830,"belgian-independence","The Belgian Revolution breaks Belgium away from the Netherlands",["be","nl"]],
    [1861,"italian-unification","The Kingdom of Italy is proclaimed",["it"]],
    [1889,"brazil-republic","Brazil's monarchy is replaced by a republic",["br"]],
    [1901,"australian-federation","Six Australian colonies federate as the Commonwealth of Australia",["au","gb"]],
    [1912,"republic-of-china","The Qing dynasty ends and the Republic of China is established",["cn"]],
    [1918,"czechoslovakia-formed","Czechoslovakia is established after the collapse of Austria-Hungary",["cz","sk","at"]],
    [1923,"turkish-republic","The Republic of Türkiye is proclaimed",["tr"]],
    [1945,"indonesia-independence","Indonesia declares independence from Dutch colonial rule",["id","nl"]],
    [1948,"korean-states","Separate governments are established in North and South Korea",null],
    [1949,"prc-founded","The People's Republic of China is proclaimed",null],
    [1957,"ghana-independence","Ghana gains independence from Britain",["gh","gb"]],
    [1960,"nigeria-independence","Nigeria gains independence from Britain",["ng","gb"]],
    [1963,"malaysia-formed","Malaya, Sabah, Sarawak and Singapore form Malaysia",["my","sg"]],
    [1971,"bangladesh-independence","Bangladesh becomes independent",null],
    [1993,"czechoslovakia-dissolved","The Czech Republic and Slovakia become separate countries",null],
    [1994,"south-africa-election","South Africa holds its first national election open to all races",null],
  ];

  function entity(country, year) {
    switch (country) {
      case "au": return year < 1901 ? "colonial-australia" : country;
      case "mx": return year < 1821 ? "new-spain" : year < 1823 ? "mexican-empire" : year >= 1864 && year < 1867 ? "second-mexican-empire" : country;
      case "br": return year < 1822 ? "portuguese-brazil" : year < 1889 ? "brazil-empire" : country;
      case "cn": return year < 1912 ? "qing-china" : year < 1949 ? "republic-china" : country;
      case "in": case "pk": case "bd": return year < 1947 ? "british-india" : country === "bd" && year < 1971 ? "east-pakistan" : country;
      case "tr": return year < 1923 ? "ottoman" : country;
      case "at": return year < 1867 ? "habsburg" : year < 1918 ? "austria-hungary" : year >= 1938 && year < 1945 ? "germany-austria" : country;
      case "cz": case "sk": return year >= 1939 && year < 1945 ? country === "cz" ? "bohemia-moravia" : "slovak-state" : year < 1993 ? "czechoslovakia" : country;
      case "pl": return year >= 1939 && year < 1945 ? "occupied-poland" : country;
      case "id": return year < 1942 ? "dutch-east-indies" : year < 1945 ? "occupied-indonesia" : country;
      case "my": return year < 1963 ? "malaya" : country;
      case "fi": return year < 1917 ? "finland-grand-duchy" : country;
      case "ro": return year < 1881 ? "romanian-principalities" : year < 1947 ? "kingdom-romania" : country;
      case "bg": return year < 1908 ? "bulgarian-principality" : year < 1946 ? "tsardom-bulgaria" : country;
      case "eg": return year < 1867 ? "ottoman-egypt" : year < 1914 ? "khedivate-egypt" : year < 1922 ? "sultanate-egypt" : year < 1953 ? "kingdom-egypt" : year >= 1958 && year < 1971 ? "united-arab-republic" : country;
      case "za": return year < 1961 ? "union-south-africa" : country;
      default: return country;
    }
  }
  const names = {
    "colonial-australia":"Australian Colonies", "new-spain":"New Spain", "mexican-empire":"First Mexican Empire", "second-mexican-empire":"Second Mexican Empire",
    "portuguese-brazil":"Portuguese Brazil", "brazil-empire":"Empire of Brazil", "qing-china":"Qing China", "republic-china":"Republic of China",
    "british-india":"British India", "east-pakistan":"East Bengal / East Pakistan", "ottoman":"Ottoman Empire", habsburg:"Austrian Empire", "austria-hungary":"Austria-Hungary",
    "germany-austria":"Austria under German annexation", "bohemia-moravia":"Protectorate of Bohemia and Moravia", "slovak-state":"Slovak Republic (1939–1945)",
    czechoslovakia:"Czechoslovakia", "occupied-poland":"Occupied Poland", "dutch-east-indies":"Dutch East Indies", "occupied-indonesia":"Japanese-occupied Dutch East Indies",
    malaya:"Federation of Malaya", "finland-grand-duchy":"Grand Duchy of Finland", "romanian-principalities":"United Principalities of Moldavia and Wallachia",
    "kingdom-romania":"Kingdom of Romania", "bulgarian-principality":"Principality of Bulgaria", "tsardom-bulgaria":"Tsardom of Bulgaria",
    "ottoman-egypt":"Egypt under Ottoman rule", "khedivate-egypt":"Khedivate of Egypt", "sultanate-egypt":"Sultanate of Egypt", "kingdom-egypt":"Kingdom of Egypt",
    "united-arab-republic":"United Arab Republic", "union-south-africa":"Union of South Africa",
  };
  const eraNames = {
    in: { mumbai:[1995,"Bombay"], kolkata:[2001,"Calcutta"], chennai:[1996,"Madras"], bengaluru:[2014,"Bangalore"], mysuru:[2014,"Mysore"], mangaluru:[2014,"Mangalore"], kochi:[1996,"Cochin"], thiruvananthapuram:[1991,"Trivandrum"], kozhikode:[1990,"Calicut"] },
    tr: { istanbul:[1930,"Constantinople"], izmir:[1930,"Smyrna"] },
    no: { oslo:[1925,"Kristiania"] },
    za: { gqeberha:[2021,"Port Elizabeth"], makhanda:[2018,"Grahamstown"], polokwane:[2002,"Pietersburg"], mbombela:[2009,"Nelspruit"], emalahleni:[2006,"Witbank"] },
    id: { jakarta:[1942,"Batavia"] },
    bd: { dhaka:[1982,"Dacca"], chattogram:[2018,"Chittagong"], cumilla:[2018,"Comilla"], jashore:[2018,"Jessore"], bogura:[2018,"Bogra"] },
  };

// Small, dated sets of playable settlements for periods before the regional catalogs.
// Each range includes its first year and excludes its final year.
const earlyPlaces = {
  de:[[1800,1871,"prussia","Kingdom of Prussia","Berlin|Potsdam"],[1806,1871,"bavaria","Kingdom of Bavaria","Munich"],[1806,1871,"saxony","Kingdom of Saxony","Dresden|Leipzig"]],
  it:[[1815,1861,"sardinia","Kingdom of Sardinia","Turin|Cagliari"],[1816,1861,"two-sicilies","Kingdom of the Two Sicilies","Naples|Palermo"],[1815,1870,"papal","Papal States","Rome"]],
  za:[[1806,1910,"cape-colony","Cape Colony","Cape Town|Stellenbosch"]],
  in:[[1800,1858,"company-india","East India Company territories","Mumbai|Chennai|Kolkata"]],
  ir:[[1800,1935,"persia","Persia","Tehran|Shiraz|Isfahan"]],
  fi:[[1809,1917,"finland-grand-duchy","Grand Duchy of Finland","Helsinki|Turku"]],
  eg:[[1800,1844,"ottoman-egypt","Egypt under Ottoman rule","Cairo|Alexandria"]],
  pl:[[1815,1832,"congress-poland","Kingdom of Poland (Congress Poland)","Warsaw"],[1832,1915,"russian-empire","Russian Empire","Warsaw"],[1915,1918,"occupied-warsaw","German-occupied Warsaw","Warsaw"]],
  ht:[[1804,1807,"ht","Haiti","Port-au-Prince"],[1807,1820,"southern-haiti","Republic of Haiti (south)","Port-au-Prince"],[1811,1820,"northern-haiti","Kingdom of Haiti (north)","Cap-Haïtien"],[1820,1980,"ht","Haiti","Port-au-Prince|Cap-Haïtien"]],
  ma:[[1800,1912,"morocco-sultanate","Sultanate of Morocco","Fez|Marrakesh|Rabat"],[1912,1956,"french-morocco","French protectorate in Morocco","Fez|Marrakesh|Rabat"]],
  th:[[1800,1939,"siam","Siam","Bangkok"],[1945,1949,"siam","Siam","Bangkok"]],
  jp:[[1800,1868,"tokugawa","Japan (Tokugawa shogunate)","Tokyo|Kyoto|Osaka|Nagasaki"]],
  id:[[1800,1811,"dutch-east-indies","Dutch East Indies","Jakarta|Semarang"],[1811,1816,"british-java","British administration of Java","Jakarta|Semarang"],[1816,1900,"dutch-east-indies","Dutch East Indies","Jakarta|Semarang|Surabaya"]],
  au:[[1788,1825,"colonial-australia","Australian Colonies","Sydney|Newcastle:1804|Hobart:1804|Launceston:1806|Bathurst:1815"]],
};
const moreStarts = {ir:1935,ma:1956,ht:1980,th:1939,fi:1917,ad:1800,sm:1800,li:1806,bo:1825,uy:1828,ec:1830,ve:1830,py:1811,lr:1847,pa:1903,cu:1902,al:1912,is:1918,hu:1918,iq:1932,jo:1946,lk:1948,kh:1953,la:1953,tn:1956,sd:1956,dz:1962,ug:1962,jm:1962,tt:1962,bb:1966,bs:1973,ao:1975,mz:1975,cv:1975,na:1990,pw:1994,fm:1986,mh:1986};
Object.assign(start,moreStarts,{
  ag:1981,aw:1986,bb:1966,bf:1960,bh:1971,bi:1962,bj:1960,bn:1984,bw:1966,bz:1981,
  cd:1960,cf:1960,cg:1960,ci:1960,cm:1960,cr:1838,cy:1960,dj:1977,dm:1978,do:1865,
  fj:1970,ga:1960,gd:1974,gm:1965,gn:1958,gq:1968,gt:1839,gw:1974,gy:1966,hn:1838,
  jm:1962,ki:1979,km:1975,kn:1983,kw:1961,lb:1943,lc:1979,ls:1966,lu:1839,
  mg:1960,ml:1960,mr:1960,mt:1964,mu:1968,mv:1965,mw:1964,ne:1960,ni:1838,nr:1968,
  pg:1975,qa:1971,rw:1962,sa:1932,sb:1978,sc:1976,sn:1960,so:1960,sr:1975,st:1975,
  sv:1841,sy:1946,sz:1968,td:1960,tg:1960,to:1970,tv:1978,tz:1964,va:1929,vc:1979,
  vn:1976,vu:1980,ws:1962,ye:1990,zm:1964,zw:1980,
  // The former Soviet republics reach independent modern entries in 1991.
  am:1991,az:1991,ge:1991,kz:1991,kg:1991,uz:1991,tm:1991,tj:1991,md:1991,ee:1991,lv:1991,lt:1991
});
const earlyName = Object.fromEntries(Object.values(earlyPlaces).flat().map(row=>[row[2],row[3]]));
Object.assign(names,earlyName);
function early(country,year) {return (earlyPlaces[country] || []).filter(([first,end])=>year>=first && year<end);}

  window.EverLifeWorldRegions = { early, regions, start, regionsFrom, entity, names, transitions, eraNames };
})();

