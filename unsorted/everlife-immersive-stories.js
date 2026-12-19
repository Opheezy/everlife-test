/* Optional annual stories. The core game still owns milestones, jobs and progression. */
(() => {
  "use strict";
  const picture = {School:"edu/grad-cap.png", Work:"emoji/1f4bc.png", Family:"emoji/1f4f7.png", Money:"emoji/1f4b0.png", Social:"emoji/1f91d.png"};
  const card = (id, tag, title, options) => ({id, tag, title, icon: picture[tag], once: true, ...options});
  const choose = (label, text, effects = {}, extra = {}) => ({label, outcomes: [{text, effects, ...extra}]});
  const signature = person => [person.first, person.last].join(" ").trim();
  const teenChild = c => c.children.find(child => c.ageOf(child) >= 11 && c.ageOf(child) <= 17);
  const schoolChild = c => c.children.find(child => c.ageOf(child) >= 6 && c.ageOf(child) <= 16);
  const sameWorkshop = c => c.flags.workshop && c.job?.tradeCode === c.flags.workshop.trade && c.job.emp === c.flags.workshop.employer;
  const canSearch = c => c.age >= 18 && c.age < 64 && !c.employed && !c.school && !c.training;

  window.EVERLIFE_STORIES = [
    card("story-school-partner", "School", "After the Bell", {
      age: [7, 16], weight: 7, npc: "classmate",
      when: c => c.school && !c.school.suspended,
      text: c => c.year < 1900
        ? "{first} is still at the schoolhouse, struggling with a page of sums. You have time to stay for a little while."
        : "{first} is still at school, trying to finish an assignment. You could stay and work it out together.",
      choices: [
        choose("Stay and help", "I worked through the assignment with {first}. We started spending more time together.",
          {smarts: 2, grades: 3, happiness: 2}, {
            run(person, api) {
              if (!person) return;
              addFriend({...person, age: api.c.ageOf(person)}, 72, "school");
              api.flag("schoolPartner", signature(person));
            },
            follow: {id: "story-school-partner-return", after: 2},
          }),
        choose("Finish my own work", "I finished my own work before going home.", {grades: 2}),
      ],
    }),
    card("story-school-partner-return", "Social", "Your Turn to Ask", {
      age: [9, 20], followOnly: true,
      selectPerson: c => c.friends.find(friend => signature(friend) === c.flags.schoolPartner),
      text: "{first} remembers the afternoon you stayed behind to help. Now {he} offers to help you with the subject you're finding hardest.",
      when: c => c.school && !c.school.suspended,
      choices: [
        choose("Study together", "I took {first} up on the offer. We got further together than I did on my own.", {grades: 5, relationship: 8, stress: -4}),
        choose("Thank {him} and work alone", "I thanked {first} for remembering and decided to work at my own pace.", {relationship: 3}),
      ],
    }),
    card("story-school-trip", "School", "The Trip List", {
      age: [8, 16], npc: "parent", weight: 8,
      when: c => c.school && !c.school.suspended && c.upbringing === "poor" && c.wealth !== "flush",
      text: c => c.year < 1900
        ? "The school is arranging an outing. {first} says there isn't room in the household budget for the fare."
        : "The school trip sign-up is due soon. {first} says the fee is more than the family can spare this week.",
      choices: [
        choose("Ask the teacher about help", "I asked my teacher privately. The school found a place for me on the outing.", {happiness: 5, confidence: 4, smarts: 1}),
        choose("Spend the afternoon with family", "I stayed home and helped {first}. We ended up having a good afternoon together.", {relationship: 7, happiness: 2}),
      ],
    }),
    card("story-school-project", "School", "Something Worth Showing", {
      age: [10, 17], weight: 5, npc: "teacher",
      when: c => c.school && c.school.grades >= 60 && !c.school.suspended,
      text: c => c.year < 1900
        ? "{first} asks if you want to present your best work at the next school exhibition."
        : "{first} wants to put your project on display at school and asks if you'll explain it to visitors.",
      choices: [
        choose("Present the project", "I spoke about the project. I stumbled at first, but the questions helped me find my footing.", {confidence: 7, grades: 4, stress: 3}),
        choose("Let the work speak for itself", "I displayed my work and let visitors read about it at their own pace.", {grades: 3, happiness: 2}),
      ],
    }),
    card("story-work-referral", "Work", "A Lead Close to Home", {
      age: [18, 63], npc: "friend", weight: 9, when: canSearch,
      boost: c => c.wealth === "stretched" ? 2 : 1,
      text: c => c.year < 1900 ? "{first} brings word of employers looking for help nearby. You could look through the vacancies before you decide where to apply."
        : c.year < 1995 ? "{first} circled a few vacancies for you in the paper. Some are close enough to go ask about in person."
        : "{first} passed along a list of nearby openings. You could look at the requirements before sending an application.",
      choices: [
        choose("Look at the openings", "I took {first}'s advice and asked to see the local job listings.", {relationship: 3, confidence: 2}, {
          nextLabel: "Open job listings",
          next: () => openJobs(isOldEra() ? "old" : "fulltime"),
        }),
        choose("Thank {him} and keep looking", "I thanked {first} for thinking of me. I'll keep looking on my own terms.", {relationship: 2}),
      ],
    }),
    card("story-workshop-shadow", "Work", "A Place Beside the Bench", {
      age: [18, 69], weight: 12,
      when: c => c.year >= 1980 && c.job?.tradeCode && c.job.tradeStage === "apprentice",
      text: "A senior tradesperson needs a second pair of hands for a difficult job. You can ask to shadow the work, or finish the tasks you already promised your crew.",
      choices: [
        choose("Shadow the job", "I shadowed an experienced tradesperson and practiced a technique I hadn't used on my own.", {perf: 4, stress: 3}, {
          run(person, api) {
            api.addTradeSkill(7);
            api.flag("workshop", {trade: api.c.job.tradeCode, employer: api.c.job.emp});
          },
          follow: {id: "story-workshop-return", after: 1},
        }),
        choose("Honor my current assignment", "I kept my word to the crew and finished our work on schedule.", {perf: 3, stress: -2}),
      ],
    }),
    card("story-workshop-return", "Work", "Now Explain It to Someone Else", {
      age: [19, 70], followOnly: true,
      when: c => c.year >= 1980 && sameWorkshop(c),
      text: "A new hire is getting stuck on the same technique you learned while shadowing. The crew asks if you can walk the new hire through it.",
      choices: [
        choose("Teach the technique", "I showed the new hire what I'd learned. Having to explain it made my own work sharper.", {perf: 5, confidence: 4},
          {run(person, api) { api.addTradeSkill(4); }}),
        choose("Offer my notes", "I shared my notes and went back to the work I was assigned.", {perf: 2, stress: -2}),
      ],
    }),
    card("story-parent-promise", "Family", "I Saved You a Seat", {
      age: [23, 79], weight: 8, selectPerson: schoolChild,
      when: c => c.employed,
      text: "{first} saved you a seat at a school performance. It falls on the same day as an extra assignment at work.",
      choices: [
        choose("Go to the performance", "I kept my promise to {first} and found the seat saved for me.", {relationship: 10, happiness: 5, stress: -2}),
        choose("Take the assignment", "I took the assignment. When I got home, {first} told me how the performance went.", {perf: 4, relationship: -7, stress: 3}, {
          run(person, api) { api.flag("missedPerformance", signature(person)); },
          follow: {id: "story-parent-make-time", after: 1},
        }),
      ],
    }),
    card("story-parent-make-time", "Family", "One Afternoon Together", {
      age: [24, 85], followOnly: true,
      selectPerson: c => c.children.find(child => signature(child) === c.flags.missedPerformance),
      text: "You missed {first}'s performance last year. Today {he} asks if you can spend an afternoon together doing something {he} picks.",
      choices: [
        choose("Protect the afternoon", "I kept the afternoon free. {first} chose what we did, and we finally had time to talk.", {relationship: 12, stress: -5}),
        choose("Talk about what I can promise", "I told {first} I couldn't promise the whole afternoon. We planned a shorter visit I could keep.", {relationship: 4}),
      ],
    }),
    card("story-family-school-supplies", "Money", "The Materials List", {
      age: [24, 75], weight: 8, selectPerson: teenChild,
      boost: c => c.upbringing === "poor" ? 1.35 : 1,
      when: c => c.wealth !== "stretched" && c.money >= c.localCost(160),
      text: "{first} wants to try making something for a school exhibition. The school will lend most of the tools, but there are supplies to buy.",
      choices: [
        choose(c => "Buy the supplies · " + c.moneyText(c.localCost(160)),
          "I bought the supplies and let {first} decide what to make.", {relationship: 7, happiness: 3}, {cost: 160}),
        choose("Make something with what we have", "I helped {first} work out what we could make from spare materials.", {relationship: 5, happiness: 2, stress: -2}),
      ],
    }),
    card("story-family-hand-me-down", "Family", "The Things We Kept", {
      age: [60, 120], weight: 6,
      selectPerson: c => c.children[0] || c.friends[0],
      text: c => c.year < 1880
        ? "{first} finds a bundle of letters you kept. {He} asks who wrote them and why you never threw them away."
        : "{first} finds a box of old photographs. {He} asks which ones you would keep if you only had room for a few.",
      choices: [
        choose("Tell the stories out loud", "I told {first} the stories I could still remember. The things we'd kept finally made sense to someone else.", {relationship: 9, happiness: 5}),
        choose("Keep the private parts to myself", "I showed {first} a few of the things I was ready to share.", {relationship: 3, stress: -3}),
      ],
    }),
    card("story-school-team", "School", "The Forgotten Equipment", {
      age: [11, 17], weight: 5, npc: "classmate",
      when: c => c.school && !c.school.suspended,
      text: "The class is about to start a team exercise. {first} forgot the equipment and hopes nobody will notice.",
      choices: [
        choose("Share my equipment", "I shared what I brought. {first} was relieved to be able to join in.", {relationship: 5, happiness: 2, confidence: 2}),
        choose("Ask the teacher for a spare", "I asked the teacher for a spare and made sure everyone could take part.", {confidence: 4, grades: 2}),
      ],
    }),
    card("story-work-handbook", "Work", "How We Do Things Here", {
      age: [22, 76], weight: 7, npc: "coworker",
      when: c => c.job && !c.job.tradeCode && (c.job.tenure >= 2 || c.job.perf >= 65),
      text: "{first} is covering part of your work and keeps running into the same problems. There are no instructions that explain how you actually do it.",
      choices: [
        choose("Write a short guide together", "I stayed to write a guide with {first}. It took extra time, but we stopped getting the same work sent back.", {perf: 5, relationship: 6, stress: 3}),
        choose("Work through one example", "I showed {first} how I handled one difficult example, then went back to my own work.", {perf: 2, relationship: 3}),
      ],
    }),
    card("story-public-vacancies", "Work", "Starting the Search", {
      age: [18, 63], when: c => canSearch(c) && !c.friends.length, weight: 8,
      text: c => c.year < 1995 ? "You've set aside the day to look for work. There are vacancies posted locally, and some are close enough to visit."
        : "You've set aside the day to look for work. There's time to check local listings and choose which jobs are worth applying for.",
      choices: [
        choose("Check the vacancies", "I set aside time to check the job listings.", {confidence: 3}, {
          nextLabel: "Open job listings",
          next: () => openJobs(isOldEra() ? "old" : "fulltime"),
        }),
        choose("Prepare for my next interview", "I organized my references and practiced how I would talk about my experience.", {confidence: 4, stress: -2}),
      ],
    }),
    card("story-lean-budget", "Money", "Making the Month Work", {
      age: [18, 115], weight: 8, when: c => c.wealth === "stretched" && !c.homeless && c.money >= c.localCost(45),
      text: "Your budget is tight. Replacing a few worn-out things would make everyday life easier, but you could stretch what you have for a little longer.",
      choices: [
        choose(c => "Replace the essentials · " + c.moneyText(c.localCost(45)),
          "I replaced the essentials. Having one less thing to worry about took a weight off my mind.", {stress: -5, happiness: 2}, {cost: 45}),
        choose("Make do for now", "I kept my savings and patched up what I could.", {stress: 1, confidence: 2}),
      ],
    }),
    card("story-comfortable-get-together", "Money", "A Table for Everyone", {
      age: [28, 115], weight: 6,
      when: c => c.wealth === "flush" && c.money >= c.localCost(280),
      selectPerson: c => c.children[0] || c.friends[0],
      text: "It's been hard to get everyone together. {first} asks if you'd host a meal and give people one evening to catch up.",
      choices: [
        choose(c => "Host the meal · " + c.moneyText(c.localCost(280)),
          "I paid for the meal. {first} stayed behind afterward and we talked longer than we had in years.", {relationship: 9, happiness: 5}, {cost: 280}),
        choose("Ask everyone to bring a dish", "We brought food to share. {first} helped me set up and we still had time to catch up.", {relationship: 6, happiness: 3}),
      ],
    }),
    card("story-reconnect", "Social", "It's Been Too Long", {
      age: [18, 120], weight: 6,
      selectPerson: c => c.friends.find(friend => friend.rel >= 25 && friend.rel < 58),
      text: c => c.year < 1950 ? "{first} writes to say {he} will be nearby for an afternoon and asks if you'd like to meet."
        : "{first} gets in touch. It's been much longer than either of you realized, and {he} asks if you can make time to meet.",
      choices: [
        choose("Make time to meet", "I met up with {first}. Once we got past the awkward part, it felt easier to talk again.", {relationship: 11, happiness: 4}),
        choose("Send a warm reply", "I said hello and asked {first} how things were going. It was a start.", {relationship: 4}),
      ],
    }),
  ];
})();



