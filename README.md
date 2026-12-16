# MuseAi Student Loan Help

![How Muse can help you with student loans](images/hero.png)

![Five jobs Muse does with you](images/how-muse-helps.png)

**A plain-words guide to using Muse, your personal AI agent, on your student loans:**
understanding what you owe, comparing repayment plans, preparing applications,
tracking deadlines, checking forgiveness, and spotting scams. Free official help
only. You sign in yourself. Muse never asks for your password.

Live page: https://museaibot.github.io/MuseAi-Student-Loan-Help/

> Snapshot date: December 16, 2026. Student loan rules changed repeatedly in
> 2026 and are still being implemented. Confirm your own eligibility, deadlines
> and amounts on [StudentAid.gov](https://studentaid.gov/) or with your loan
> servicer before you switch plans, consolidate, or submit anything. This repo
> is general information, not financial, legal, or tax advice.

## The short version

Muse cannot forgive your loans, and nobody can promise you that. What Muse
can do is the work around the loans, so you make the official move once, with
the right numbers in front of you:

1. **Read** your StudentAid.gov dashboard, servicer letters, and notices with
   you, and explain every line in plain words: loan type, disbursement date,
   balance, interest rate, servicer, status, current plan.
2. **Compare** repayment plans side by side: monthly payment, total paid,
   years in repayment, and what could be forgiven at the end.
3. **Prepare** everything before you open the official application, so the
   form is a copy-and-check job instead of a research project.
4. **Track** the dates that cost money when missed: servicer deadlines,
   income recertification, PSLF form renewals, forbearance end dates.
5. **Protect** you from debt-relief scams that charge for help the government
   gives free.

## December 2026: which plans are still standing?

![Which plans are still standing](images/plan-map-2026.png)

| Plan | Status, Dec 2026 | Who it covers |
|---|---|---|
| SAVE | **Ended** by court order in March 2026 | Former SAVE borrowers must choose another plan. Servicers sent notices starting July 1, 2026, with 90 days from your notice to choose, then a final 30-day deadline. Miss it and you are placed in a fixed plan. |
| IBR (Income-Based Repayment) | Open | Direct and FFEL loans disbursed **before July 1, 2026**. Payment is 10% or 15% of discretionary income depending on when you first borrowed, never more than the 10-year Standard payment. Remaining balance forgiven after 20 or 25 years. |
| RAP (Repayment Assistance Plan) | Open, new July 1, 2026 | The only income-driven plan for loans disbursed **on or after July 1, 2026**, and an option for earlier Direct Loans. Forgiveness after 360 qualifying payments (30 years). Payments can count toward PSLF. |
| PAYE and ICR | Closing | Direct Loans disbursed before July 1, 2026 only. Both end no later than **July 1, 2028**. |
| Standard / Graduated / Extended | Open for older loans | Fixed-payment plans for loans disbursed before July 1, 2026. |
| Tiered Standard | Open, new | The fixed-payment plan if you have a loan disbursed on or after July 1, 2026. |
| PSLF (Public Service Loan Forgiveness) | Open | Direct Loans, 120 qualifying monthly payments under a qualifying plan, while working full-time (30+ hours a week) for a government or qualifying nonprofit employer. Remaining balance forgiven. |

Official starting points:

- SAVE transition FAQ: https://studentaid.gov/articles/save/
- Forgiveness overview: https://studentaid.gov/articles/student-loan-forgiveness/
- PSLF beginner tips: https://studentaid.gov/articles/4-tips-pslf-success/

## What to ask Muse

Copy a prompt, fill in your numbers, and paste it to your Muse. Never paste a
password, FSA ID, Social Security number, or full account number.

```text
Read my student loan situation with me. I will tell you each loan's type,
balance, interest rate, disbursement date, servicer, and current plan from my
StudentAid.gov dashboard. Explain what each line means and list anything that
looks wrong or urgent.
```

```text
Compare my repayment options. My income is about $X a year, family size Y,
loans disbursed before/after July 1, 2026. Show Standard, IBR, and RAP side by
side: monthly payment, total paid, years, and possible forgiveness. Label every
estimate and tell me which numbers to confirm in the official Loan Simulator.
```

```text
I was on SAVE and got a notice from my servicer. Help me find my exact deadline,
compare the plans I am eligible for, and make a checklist for choosing before
the deadline so I am not auto-placed in a fixed plan.
```

```text
Check my PSLF path. My employer is X, I work Y hours a week, my loans are
Direct Loans, and I have made about Z payments. Tell me what to verify with the
PSLF Help Tool and set me a yearly reminder to submit the form.
```

```text
I got a call/text/letter offering student loan forgiveness for a fee. Here is
exactly what it says: "...". Check it against the Federal Student Aid scam
warning signs and tell me the free official way to get the same help.
```

More prompts: [docs/prompts.md](docs/prompts.md)

## The safety rules

![Scam shield](images/scam-shield.png)

- **You never have to pay for help with federal student loans.** Federal
  Student Aid and your loan servicer help you for free, including income-driven
  repayment, consolidation, and forgiveness applications.
  https://studentaid.gov/resources/scams
- **Muse never asks for your password, FSA ID, or Social Security number,**
  and never needs them. Anyone who asks is a red flag, including anyone
  claiming to be the government.
  https://studentaid.gov/help-center/answers/article/how-to-identify-student-loan-scam
- **You sign in yourself, live, on the official site.** StudentAid.gov is a
  serious site, like banking or taxes. Muse prepares and explains beside you;
  you log in and you press submit, on your explicit go, in that moment.
- **No guaranteed forgiveness.** Immediate total cancellation for a fee is a
  scam pattern. Real forgiveness has rules, counts, and dates.
- **Consolidation is a one-way door for some borrowers.** A consolidation loan
  disbursed on or after July 1, 2026 can limit you to RAP or Tiered Standard.
  Compare first, consolidate second, never under pressure.
- **Private loans are different.** Federal plans, PSLF, and IDR forgiveness do
  not apply to private student loans. Muse can still help you read the terms,
  compare refinance offers, and budget, but the lender's contract rules.

Full rules: [docs/safety-rules.md](docs/safety-rules.md)

## Guides in this repo

- [How Muse helps, step by step](docs/how-muse-helps.md)
- [Repayment plans, December 2026](docs/repayment-plans-2026.md)
- [Forgiveness paths](docs/forgiveness.md)
- [Delinquency and default](docs/default-and-delinquency.md)
- [Scam shield](docs/scam-shield.md)
- [Copy-ready prompts](docs/prompts.md)
- [Safety rules](docs/safety-rules.md)

## What Muse will not do

- Log into StudentAid.gov, a servicer, a bank, or a tax site for you or
  without you.
- Submit an application, consolidation, or payment without you present and
  ordering it in that moment.
- Promise forgiveness, a payment amount, or an approval. Estimates are labeled
  estimates; the official simulator and your servicer decide.
- Charge you, or send you to anyone who charges, for federal loan help.

## Contributing

Corrections with an official source and a date are welcome. Rules change fast;
every claim in this repo should carry its date. See
[CONTRIBUTING.md](CONTRIBUTING.md).

Built with GitHub Workflow 1: README images first, issues last.
