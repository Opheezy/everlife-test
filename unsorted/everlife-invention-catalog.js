(() => {
  "use strict";

  const icons = {
    Astronomy: "emoji/1f31f.png", Physics: "emoji/1f4a1.png", Engineering: "freelife/apple/2699-fe0f.png",
    Chemistry: "emoji/1f9ea.png", Biology: "freelife/apple/1f331.png", Medicine: "emoji/1f3e5.png", "Computer Science": "emoji/1f4bb.png",
  };

  // These are fictional Workshop opportunities. Each wave describes the years it can appear.
  const waves = [
    [1800, 1833, [
      ["spring_scale", "Pocket Spring Scale", "Physics", "A market inspector wants a portable way to compare small weights", "A scale maker"],
      ["seed_spacing", "Seed Spacing Wheel", "Engineering", "A grower wants straighter rows with fewer stops to measure", "A farm-tool maker"],
      ["rain_ledger", "Rainfall Recording Gauge", "Physics", "A mill keeper wants a reliable rainfall record between visits", "A millers' cooperative"],
      ["press_quick_clamp", "Quick-Setting Printing Clamp", "Engineering", "Printers want to change layouts more quickly without moving a line of type", "A printing supplier"],
      ["leaf_press_case", "Traveling Specimen Press", "Biology", "A botanical society wants a compact case for its field collections", "A field outfitter"],
    ]],
    [1815, 1848, [
      ["counting_wheel", "Mechanical Counting Wheel", "Engineering", "A cloth merchant wants to keep count while working a roll by hand", "A textile toolmaker"],
      ["sash_balance", "Adjustable Sash Balance", "Engineering", "A builder wants tall windows to open without jamming", "A joiners' guild"],
      ["portable_star_chart", "Field Star-Chart Dial", "Astronomy", "Traveling observers want to compare their logs without carrying a full atlas", "A chart publisher"],
      ["field_barometer", "Weather Station Barometer Case", "Physics", "A coastal watch station wants its readings to survive daily transport", "An instrument maker"],
      ["dry_archive_tray", "Ventilated Archive Drawer", "Chemistry", "An archive needs storage that holds papers flat through damp winters", "A cabinetmaker"],
    ]],
    [1830, 1865, [
      ["thread_tension", "Self-Adjusting Thread Guide", "Engineering", "Tailors want an even stitch when changing between kinds of cloth", "A garment supplier"],
      ["railway_timetable", "Station Timetable Drum", "Engineering", "Passengers want one display that shows arrivals from every platform", "A railway company"],
      ["pocket_field_lens", "Folding Field Lens", "Biology", "Naturalists want a small lens they can use without setting up a stand", "An optical supplier"],
      ["clinic_trolley", "Quiet Ward Trolley", "Medicine", "Ward staff want to move supplies without disturbing patients at night", "A hospital supplier"],
      ["letterpress_counter", "Letterpress Run Counter", "Engineering", "A press operator wants to know precisely how many sheets were printed before lunch", "A printing equipment firm"],
    ]],
    [1850, 1886, [
      ["rail_shock_gauge", "Railcar Vibration Recorder", "Physics", "A railway wants to compare how comfortably freight travels on different lines", "A railcar manufacturer"],
      ["archival_ink_case", "Refillable Ledger Ink Case", "Chemistry", "Clerks want to carry writing supplies without staining their ledgers", "A stationery house"],
      ["studio_mount", "Adjustable Portrait Camera Stand", "Physics", "A portrait studio wants to change camera height while keeping shots steady", "A camera supplier"],
      ["stockroom_carousel", "Rotating Stockroom Rack", "Engineering", "A wholesaler needs to reach small parts at the back of a crowded cabinet", "A merchant outfitter"],
      ["reading_lamp_shade", "Directional Reading Lamp Shade", "Physics", "A reading room wants enough light on the page without glare across the table", "A lamp maker"],
    ]],
    [1870, 1906, [
      ["index_drawer", "Cross-Reference Library Drawer", "Engineering", "Librarians want to consult two card indexes without moving an entire cabinet", "A library supplier"],
      ["pedal_polisher", "Pedal-Assist Finishing Bench", "Engineering", "Furniture makers want steadier polishing while keeping both hands available", "A tool manufacturer"],
      ["photo_plate_case", "Light-Tight Photographic Plate Case", "Astronomy", "An observatory wants its plates to arrive unscratched after long rail journeys", "A photographic supplier"],
      ["insulated_delivery", "Insulated Delivery Chest", "Chemistry", "Shops want a delivery chest that stays cold without wetting the contents", "A grocery wholesaler"],
      ["hanging_wash_rack", "Collapsible Laundry Drying Rack", "Engineering", "Families in small city homes want drying space they can put away", "A housewares maker"],
    ]],
    [1890, 1926, [
      ["bicycle_service_stand", "Folding Bicycle Repair Stand", "Engineering", "A repair shop wants to take its stand to weekend cycling meets", "A bicycle workshop"],
      ["portable_shade_meter", "Portable Light Exposure Meter", "Physics", "Photographers want a quicker comparison between indoor and outdoor exposures", "A camera company"],
      ["projection_cabinet", "Portable Lecture Projector Case", "Physics", "Schools want to move slide equipment between classrooms without losing parts", "An educational supplier"],
      ["water_gauge_dial", "Workshop Water-Level Dial", "Engineering", "A building keeper wants tank levels visible without climbing to the roof", "A building equipment maker"],
      ["letter_route_case", "Route-Sorted Postal Case", "Engineering", "A post office wants a way to sort delivery slips by street before opening time", "A postal equipment supplier"],
    ]],
    [1910, 1948, [
      ["kitchen_timer_panel", "Multi-Dial Kitchen Timer", "Engineering", "Cooks want to keep track of several dishes when the kitchen gets busy", "A kitchen supplier"],
      ["radio_dial", "Fine-Tuning Radio Dial", "Physics", "Radio owners want to return to a favorite station without searching for it again", "A radio manufacturer"],
      ["portable_field_cooler", "Insulated Field Sample Carrier", "Biology", "Survey crews want an easier way to protect specimens during long field trips", "A field equipment supplier"],
      ["shop_display_frame", "Interchangeable Shop Display Frame", "Engineering", "A department store needs to swap signs without replacing the whole frame", "A display manufacturer"],
      ["ward_reading_light", "Adjustable Bedside Reading Light", "Medicine", "Hospital patients want to read without lighting up the whole room", "A medical furnishings firm"],
    ]],
    [1930, 1969, [
      ["microphone_arm", "Vibration-Isolated Microphone Arm", "Physics", "Radio presenters want less table noise and a clear desk", "A studio equipment maker"],
      ["weatherproof_switch", "Weatherproof Outdoor Switch Box", "Engineering", "Park crews want controls they can operate without opening an exposed panel", "An electrical supplier"],
      ["home_freezer_basket", "Adjustable Freezer Basket", "Chemistry", "Households want to find older items without emptying a whole compartment", "An appliance manufacturer"],
      ["braille_label_press", "Portable Raised-Letter Label Press", "Engineering", "A community organization wants to mark drawers and switches with accessible labels", "An accessibility equipment maker"],
      ["bus_route_display", "Two-Sided Bus Route Display", "Engineering", "Passengers need route information from the curb and inside the station", "A transit supplier"],
    ]],
    [1950, 1988, [
      ["solid_state_recorder", "Solid-State Field Recorder", "Physics", "A station needs lighter equipment for interviews away from the studio", "A broadcast equipment maker"],
      ["weather_logger", "Battery-Powered Weather Logger", "Physics", "A farm cooperative wants readings recorded through the night", "A weather instrument maker"],
      ["orchard_counter", "Orchard Survey Counter", "Biology", "Orchard crews want a quick way to keep track of observations by row", "A garden supplies company"],
      ["clipping_catalog", "Desktop Document Sorting Station", "Engineering", "A municipal office needs to route large bundles of applications without losing track of them", "An office equipment firm"],
      ["tape_case_selector", "Numbered Recording Tape Carousel", "Engineering", "A broadcaster wants to retrieve labeled tapes quickly from a small desk", "A media equipment supplier"],
    ]],
    [1970, 1998, [
      ["solar_porch_light", "Solar Porch Light Controller", "Engineering", "A housing cooperative wants outdoor lights that last through cloudy evenings", "A lighting supplier"],
      ["personal_energy_meter", "Plug-In Energy Use Display", "Physics", "Households want to compare the running costs of their appliances", "A home energy manufacturer"],
      ["portable_note_keyboard", "Pocket Note Keyboard", "Computer Science", "Reporters want a portable way to store notes without carrying a full terminal", "A personal electronics firm"],
      ["clinic_queue_panel", "Quiet Clinic Queue Display", "Medicine", "A busy clinic wants to call patients without broadcasting names across a waiting room", "A clinic equipment supplier"],
      ["reusable_shipping_corner", "Reusable Shipping Corner Guard", "Chemistry", "Furniture suppliers want protective packaging that handles more than one delivery", "A packaging firm"],
    ]],
    [1985, 2008, [
      ["computer_file_adapter", "Personal File Transfer Adapter", "Computer Science", "Offices need to move records between incompatible desktop computers", "An office technology company"],
      ["talking_receipt_reader", "Talking Receipt Reader", "Computer Science", "A consumer group wants shopping receipts that can be heard as well as read", "An accessibility supplier"],
      ["battery_travel_case", "Travel Battery Organizer", "Engineering", "Field crews need a way to separate charged and exhausted equipment batteries", "An electronics outfitter"],
      ["programmable_garden_timer", "Programmable Garden Watering Dial", "Biology", "A community garden wants beds watered on different schedules", "A garden equipment firm"],
      ["adjustable_monitor_arm", "Quick-Adjust Desktop Monitor Arm", "Engineering", "Shared workstations need to adjust quickly for people of different heights", "A workplace outfitter"],
    ]],
    [1995, 2017, [
      ["pocket_access_reader", "Pocket Text Magnifier", "Physics", "Readers want to enlarge short printed notices wherever they are", "An optical company"],
      ["rechargeable_bike_light", "Rechargeable Commuter Bike Light", "Engineering", "Commuters want a light they can charge at work and use through the evening", "A cycling manufacturer"],
      ["digital_seed_index", "Portable Garden Collection Index", "Biology", "Gardens want a consistent way to look up plant records from the field", "A botanical equipment supplier"],
      ["archive_scanner_cradle", "Gentle Book Scanner Cradle", "Engineering", "Archivists want to digitize books without flattening their bindings", "An archive equipment company"],
      ["home_network_display", "Home Connection Status Panel", "Computer Science", "Families want one simple display that tells them whether each room has a connection", "A consumer electronics firm"],
    ]],
    [2007, 2027, [
      ["tactile_navigation_clip", "Tactile Navigation Clip", "Computer Science", "Walkers want quiet physical prompts they can use without checking a screen", "An accessibility technology firm"],
      ["window_energy_sensor", "Window Heat-Loss Sensor", "Physics", "Renters want to compare which rooms lose the most heat after dark", "A home energy supplier"],
      ["quiet_ebike_mount", "Quick-Service E-Bike Cargo Mount", "Engineering", "Delivery riders need to swap containers without returning to a workshop", "A cycling equipment firm"],
      ["sort_safe_packaging", "Easy-Sort Reusable Mailer", "Chemistry", "A retailer wants customers to return envelopes without guessing which parts can be reused", "A packaging cooperative"],
      ["accessible_appointment_display", "Accessible Appointment Check-In Panel", "Medicine", "A clinic wants a check-in panel that works for visitors who cannot use a small touch screen", "A hospital technology supplier"],
    ]],
    [2018, 2036, [
      ["indoor_air_tile", "Indoor Air Quality Desk Tile", "Engineering", "Shared offices want an easy-to-read summary of changing indoor conditions", "A workplace equipment company"],
      ["adaptable_glare_shade", "Adaptive Glare Window Shade", "Physics", "A library wants to reduce glare throughout the day without losing useful daylight", "A building technology company"],
      ["repairable_earbuds", "Tool-Free Repairable Earbuds", "Engineering", "A repair cooperative wants to replace small worn parts instead of discarding the whole unit", "A consumer electronics maker"],
      ["material_passport_tag", "Reusable Material Passport Tag", "Chemistry", "Builders want salvaged panels to carry a consistent record of their previous use", "A circular materials supplier"],
      ["garden_sound_station", "Garden Sound Survey Station", "Biology", "A park wants to compare wildlife activity and ordinary city noise over a season", "An urban ecology partnership"],
    ]],
    [2030, 2055, [
      ["robot_joint_module", "Swappable Service Robot Joint", "Engineering", "Repair depots want to bring a service robot back online without replacing an entire arm", "A robotics repair cooperative", "One depot could swap it quickly, but a second reported that it was hard to align after a minor bump."],
      ["orbital_optics_shield", "Adaptive Orbital Telescope Shade", "Astronomy", "An orbital survey wants steadier images when sunlight crosses its field of view", "An orbital observatory consortium", "The telescope performed well in the simulator but lost part of its viewing window on the first long trial."],
      ["thermal_storage_tile", "Heat-Storage Building Tile", "Physics", "Apartment buildings want to hold some daytime warmth for the evening temperature drop", "A building energy consortium", "Residents near the exterior wall saw a different result from those in the center of the building."],
      ["self_healing_case", "Self-Healing Transit Seat Panel", "Chemistry", "A transit agency wants replacement panels that recover from routine surface scuffs", "A materials cooperative", "The life test went well on new panels. The same finish behaved differently on refurbished ones."],
      ["offline_interpreter_pin", "Offline Interpreter Pin", "Computer Science", "Visitors want a compact interpreter for places with unreliable connections", "An accessibility technology firm", "The first demo handled quiet meetings but struggled when several people spoke at once."],
    ]],
    [2045, 2075, [
      ["field_service_robot_crate", "Self-Sorting Robot Repair Crate", "Engineering", "Depot staff want a crate that keeps repair modules organized during deliveries", "A repair equipment company"],
      ["smart_glazing_insert", "Removable Smart Glazing Insert", "Physics", "Renters want window glare control without permanently altering the building", "A housing technology group"],
      ["pollinator_route_marker", "Wildlife Corridor Survey Marker", "Biology", "Park teams want to compare corridor visits without installing permanent hardware", "An ecology equipment company"],
      ["quiet_rehab_assist", "Quiet Rehabilitation Session Display", "Medicine", "Community centers want clear visual feedback without distracting the people in the next room", "A medical design cooperative"],
      ["deep_field_alignment_dial", "Autonomous Observatory Alignment Dial", "Astronomy", "Remote observatories want a simpler way to compare how instruments line up after a windy night", "A telescope equipment firm"],
    ]],
    [2060, 2094, [
      ["reconfigurable_habitat_wall", "Reconfigurable Habitat Wall", "Engineering", "A research station wants rooms that can be reassigned without major rebuilding", "A habitat furnishings cooperative"],
      ["virtual_archive_projector", "Portable Spatial Archive Projector", "Computer Science", "Small museums want visitors to explore objects that cannot travel", "An exhibit technology supplier"],
      ["repairable_surface_insert", "Exchangeable Surface Renewal Insert", "Chemistry", "A public works department wants worn surfaces that can be restored a small section at a time", "A materials manufacturer"],
      ["remote_sky_timekeeper", "Distributed Observatory Timekeeper", "Astronomy", "Distant telescopes want a consistency check when reception is interrupted", "A survey equipment consortium"],
      ["home_recovery_display", "Accessible Home Recovery Journal", "Medicine", "Occupational therapists want an easy way for volunteers to review the activities they recorded at home", "An assistive design group"],
    ]],
    [2080, Infinity, [
      ["orbital_repair_frame", "Remote Orbital Repair Frame", "Engineering", "An orbital workshop wants a frame that holds a variety of ordinary replacement panels", "A station equipment company"],
      ["long_life_habitat_tile", "Long-Life Habitat Climate Tile", "Physics", "Station planners want indoor surfaces that moderate day-to-day temperature swings", "A habitat energy consortium"],
      ["seed_archive_display", "Living Archive Collection Reader", "Biology", "A garden archive wants its public collection trail to remain usable across generations of equipment", "A biological archive foundation"],
      ["adaptive_label_sheet", "Reusable Adaptive Label Sheet", "Chemistry", "A distribution network wants packaging labels that can survive years of reassignment", "A circular packaging supplier"],
      ["portable_sensory_console", "Adaptable Sensory Access Console", "Computer Science", "A theater wants each visitor to choose accessible audio and caption settings with one small device", "An accessibility media company"],
    ]],
  ];

  const ideas = waves.flatMap(([from, to, entries]) => entries.map(([id, name, subject, pitch, use, issue], index) => ({
    id, name, ico: icons[subject], y: from, from, to, applied: true, catalog: true, subject, pitch,
    roy: from >= 1980 ? 90 + 25 * index : 1800 + 290 * index, mat: 9 + 3 * index, danger: 0.025, use, issue,
  })));

  const historicalAdjustments = {
    modular_bench: [1800, 1949], heat_meter: [1850, 1979], colorfast_ink: [1835, 1985],
  };

  function period(idea) {
    return idea.catalog ? [idea.from, idea.to] : historicalAdjustments[idea.id] || [idea.y - 12, idea.y + 5];
  }

  function available(idea, year) {
    const [start, end] = period(idea);
    return start <= year && year <= end;
  }

  function score(seed) {
    let hash = 2166136261;
    for (let i = 0; i < seed.length; i++) hash = Math.imul(hash ^ seed.charCodeAt(i), 16777619);
    hash ^= hash >>> 16;
    hash = Math.imul(hash, 0x7feb352d);
    return (hash ^ (hash >>> 15)) >>> 0;
  }

  function select(inventions, year, done, seed) {
    const completed = new Set(done);
    const eligible = inventions.filter(idea => available(idea, year) && !completed.has(idea.id));
    // Reserve space for new ideas, then rotate the remaining offers each calendar year.
    const ranked = list => list.sort((a, b) => score(`${seed}:${year}:${a.id}`) - score(`${seed}:${year}:${b.id}`));
    const recent = ranked(eligible.filter(idea => period(idea)[0] >= year - 4)).slice(0, 2);
    const rotating = ranked(eligible.filter(idea => !recent.includes(idea)));
    return [...recent, ...rotating].slice(0, 4);
  }

  window.EverLifeInventionCatalog = { ideas, available, select };
})();
