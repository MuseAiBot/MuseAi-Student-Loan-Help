const SITUATIONS = {
  "I was on SAVE": {
    steps: ["Find your servicer notice and exact deadline. Notices started July 1, 2026; you get 90 days to choose, then a final 30-day deadline.", "List your loans with disbursement dates. Before July 1, 2026 keeps IBR open; newer loans mean RAP or Tiered Standard.", "Compare IBR vs RAP at your income, then confirm in the official Loan Simulator.", "Apply free on StudentAid.gov, signed in yourself, before the deadline so you are not auto-placed in a fixed plan.", "Set your annual recertification reminder the same day."],
    prompt: "I was enrolled in SAVE and my servicer sent a notice. Help me find my exact deadline, list the plans I am eligible for based on my disbursement dates, compare IBR and RAP for my income, and make a dated checklist so I choose in time instead of being auto-placed in a fixed plan."
  },
  "My payment is too high": {
    steps: ["Check income-driven repayment first. At low income the payment can be $0 and still count toward forgiveness.", "Compare IBR and RAP if both are open to you; the math differs.", "Only then look at deferment or forbearance, with the interest cost in writing.", "Never just stop paying without a plan in place."],
    prompt: "My student loan payment is $X and I cannot afford it. Walk me through income-driven repayment first, including whether a $0 payment is possible at my income, then deferment and forbearance with their interest costs. Label every estimate."
  },
  "I work in public service": {
    steps: ["Confirm your loans are Direct Loans. FFEL or Perkins must consolidate first, which resets counts, so check before acting.", "Confirm your employer qualifies and you average 30+ hours a week.", "Repay under a qualifying plan, usually income-driven.", "Submit the PSLF form every year and at every job change using the PSLF Help Tool."],
    prompt: "Check my Public Service Loan Forgiveness path. My employer is X, I work Y hours a week, my loans are Direct Loans, and I have made about Z payments. Tell me what to verify in the PSLF Help Tool and set a yearly reminder to submit the form."
  },
  "I am behind or in default": {
    steps: ["Confirm your status on StudentAid.gov. Delinquent, 90-day credit reporting, and 270-day default are different lines.", "Compare rehabilitation (nine on-time payments in 10 months) against consolidation, including the July 1, 2026 plan limits.", "Call the Default Resolution Group free at 1-800-621-3115. Fresh Start ended in October 2024; anyone selling it is out of date or scamming.", "Get every agreement and deadline in writing."],
    prompt: "I am behind on my federal student loans and may be in default. Help me confirm my status, compare loan rehabilitation, consolidation with its July 1, 2026 plan limits, and any discharge I may qualify for. Give me the free official numbers and a call script."
  },
  "Someone offered relief for a fee": {
    steps: ["Stop. You never have to pay for help with federal student loans.", "Check the offer: up-front fee, guaranteed forgiveness, password request, power of attorney, act-now pressure. Any one is a red flag.", "Type StudentAid.gov yourself, sign in, and find your real servicer.", "Paste the message to Muse for a scam check before you reply to anyone."],
    prompt: "I got this call/text/email/letter offering student loan help: \"...\". Check it against the Federal Student Aid scam warning signs, tell me plainly if it looks like a scam, and give me the free official way to get the same help."
  },
  "I am just starting repayment": {
    steps: ["List every loan: type, balance, rate, disbursement date, servicer.", "Your disbursement dates decide your plan menu in 2026. Learn them first.", "Compare Standard against income-driven plans on total cost, not just monthly payment.", "Set autopay only after the plan choice is right, and calendar your recertification date."],
    prompt: "Read my student loan situation with me. I will give you each loan's type, balance, interest rate, disbursement date, servicer, status, and current plan. Explain what each line means, compare my plan options, and flag anything urgent."
  }
};
const sitEl = document.getElementById('sit'), panel = document.getElementById('panel'), promptEl = document.getElementById('prompt');
Object.keys(SITUATIONS).forEach((name, i) => {
  const b = document.createElement('button'); b.type = 'button'; b.textContent = name;
  b.onclick = () => {
    document.querySelectorAll('#sit button').forEach(x => x.classList.remove('on')); b.classList.add('on');
    const s = SITUATIONS[name];
    panel.innerHTML = '<strong>' + name + ' — your next steps</strong><ol>' + s.steps.map(x => '<li>' + x + '</li>').join('') + '</ol>';
    promptEl.textContent = s.prompt; document.getElementById('copied').textContent = '';
  };
  sitEl.appendChild(b); if (i === 0) b.click();
});
document.getElementById('copyBtn').onclick = async () => {
  try { await navigator.clipboard.writeText(promptEl.textContent); document.getElementById('copied').textContent = ' Copied.'; }
  catch (e) { document.getElementById('copied').textContent = ' Select the text and copy it manually.'; }
};
const CHECKS = [
  "I confirmed my loan types and disbursement dates on StudentAid.gov.",
  "I compared at least two eligible plans on payment, total paid, years, and forgiveness.",
  "I confirmed the winner in the official Loan Simulator or with my servicer.",
  "I am signing in myself, live, on the official site. Nobody asked for my password.",
  "Nobody is charging me a fee for federal loan help.",
  "I set reminders for recertification, PSLF renewal, and every servicer deadline."
];
const checksEl = document.getElementById('checks');
CHECKS.forEach(text => {
  const label = document.createElement('label'); label.className = 'check';
  const box = document.createElement('input'); box.type = 'checkbox';
  box.onchange = () => {
    const done = checksEl.querySelectorAll('input:checked').length;
    document.getElementById('progress').textContent = done + ' of ' + CHECKS.length + ' checked' + (done === CHECKS.length ? ' — ready to submit, on your go.' : '');
  };
  label.appendChild(box); label.appendChild(document.createTextNode(text)); checksEl.appendChild(label);
});
