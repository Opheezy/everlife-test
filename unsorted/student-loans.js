(()=>{
  const LOAN_RATE = 0.05;
  const PAYMENT_RATE = 0.08;
  const CASH_CAP = 0.10;
  const balance = () => Math.max(0, Number(state.studentLoans) || 0);
  const save = () => { if (typeof window.blSaveLife === "function") window.blSaveLife(); };
  const money = amount => Math.max(0, Math.min(balance(), Math.floor(amount)));

  function makePayment(amount, voluntary = false) {
    const paid = money(Math.min(amount, Math.max(0, Number(state.money) || 0)));
    if (!paid) return 0;
    state.money -= paid;
    state.studentLoans = Math.max(0, balance() - paid);
    if (state.studentLoans < 1) state.studentLoans = 0;
    renderStats();
    say(voluntary ? `I made a voluntary student-loan payment of ${usd(paid)}.` : `I paid ${usd(paid)} toward my student loans.`);
    save();
    return paid;
  }

  function loanCard() {
    const debt = balance();
    if (!debt) return notice("No student loans", "You have no student-loan balance to pay.", null, true);
    const cash = Math.max(0, Number(state.money) || 0);
    const choices = [25, 50, 100].map(percent => {
      const amount = money(Math.min(cash, Math.ceil(debt * percent / 100)));
      return [`Pay ${percent}% · ${usd(amount)}`, () => {
        if (!amount) return notice("Not enough cash", "You do not have cash available for a payment right now.", null, true);
        makePayment(amount, true);
        loanCard();
      }];
    });
    choices.push(["Not now", () => {}]);
    jCard({tag:"Finances", iconSrc:"emoji/1f4b3.png", title:"Student Loans", lead:"Pay down your education debt whenever you have available cash. Your balance is included in net worth.", rows:[["Balance", usd(debt)],["Available cash",usd(cash)]], choices});
  }

  const originalOpenAssets = window.openAssets;
  if (typeof originalOpenAssets === "function") {
    window.openAssets = function() {
      originalOpenAssets.apply(this, arguments);
      const debt = balance();
      if (!debt || sTitle.textContent !== "ASSETS" || sList.querySelector("#assetStudentLoans") || document.querySelector(".phone").classList.contains("y2018")) return;
      const row = document.createElement("div");
      row.className = "row"; row.id = "assetStudentLoans";
      row.innerHTML = `<img src="emoji/1f4b3.png"><div class="t"><b>Student Loans</b><span>Outstanding balance · ${usd(debt)}</span></div><span class="chev">›</span>`;
      row.onclick = () => { play("choice"); loanCard(); };
      const misc = [...sList.querySelectorAll(".sec")].find(el => el.textContent.trim() === "Misc.");
      if (misc) misc.insertAdjacentElement("afterend", row); else sList.appendChild(row);
    };
  }

  function loanYear() {
    const debt = balance();
    if (!debt || state.dead) return;
    const currentAge = Number(state.age) || 0;
    if (state.studentLoanLastAge == null) state.studentLoanLastAge = currentAge - 1;
    if (currentAge <= state.studentLoanLastAge) return;
    state.studentLoanLastAge = currentAge;
    const interest = Math.round(debt * LOAN_RATE);
    state.studentLoans = debt + interest;
    const enrolled = !!((state.school && state.school.college) || (state.tradeSchool && state.tradeSchool.status === "enrolled"));
    let paid = 0;
    if (!enrolled && state.job && Number(state.job.pay) > 0) {
      const incomeLimit = Math.floor(Number(state.job.pay) * PAYMENT_RATE);
      const cashLimit = Math.floor(Math.max(0, Number(state.money) || 0) * CASH_CAP);
      paid = makePayment(Math.min(incomeLimit, cashLimit), false);
    }
    if (!paid && interest > 0) say(`Student-loan interest added ${usd(interest)} to my balance.`);
    save();
  }

  ageBtnEl.addEventListener("click", () => {
    const lifeId = state.lifeId, age = state.age;
    setTimeout(() => {
      if (state.lifeId === lifeId && state.age === age + 1 && !state.dead) loanYear();
    }, 0);
  }, true);

  window.EVERLIFE_STUDENT_LOANS = { balance, makePayment, loanCard };
})();
