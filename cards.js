// Household cards and their reward rules, taken from the T&Cs provided (Dec 2026).
// Schema: see engine.js. Extra fields used here:
//   upi          true for RuPay cards that can be used on UPI (needed for the "UPI" spend)
//   image        card photo (from the bank's website), shown on the result
//   holders      who carries this card (add-on cards count for both)
//   notes        shown under Details
//   validFrom / validUntil on a rule: "YYYY-MM-DD", rule only applies in that window
window.CARDS_ARE_SAMPLE = false;

const BOTH = ["Shravan", "Aathira"];

window.CARDS = [
  {
    id: "sbi_octane",
    image: "cards/sbi_octane.webp",
    name: "BPCL SBI Octane",
    bank: "SBI Card",
    colors: ["#4a1420", "#8c2a3c"],
    holders: BOTH,
    notes: ["Aathira holds an add-on: caps are shared with Shravan's card.", "4 Reward Points = ₹1."],
    pointValue: 0.25,
    base: { earn: 1, per: 100, note: "1 RP/₹100 on other spends" },
    rules: [
      { on: ["fuel_bpcl", "bharat_gas"], earn: 25, per: 100, cap: { points: 2500, period: "statement" },
        note: "25 RP/₹100 at BPCL & Bharat Gas (website/app). Not on UPI fuel payments" },
      { on: ["dining", "groceries", "departmental", "movies"], earn: 10, per: 100, note: "10 RP/₹100 on dining, grocery, departmental stores, movies" },
      { on: ["fuel_non_bpcl", "wallet_load"], excluded: true, note: "No reward points" },
    ],
    extras: [
      { on: ["fuel_bpcl"], pct: 1, maxTxn: 4000, cap: { amount: 100, period: "statement" }, label: "1% fuel surcharge waiver at BPCL" },
    ],
  },
  {
    id: "amazon_icici",
    image: "cards/amazon_icici.webp",
    name: "Amazon Pay ICICI",
    bank: "ICICI Bank",
    colors: ["#131a22", "#37475a"],
    holders: ["Shravan"],
    notes: ["Rewards are credited as Amazon Pay balance (₹1 = ₹1).", "5% on Amazon is with Amazon Prime."],
    pointValue: 1,
    base: { pct: 1, note: "1% on non-Amazon spends" },
    rules: [
      { on: ["amazon"], pct: 5, note: "5% on Amazon.in (Prime)" },
      { on: ["amazon_pay_bills"], pct: 2, note: "2% on bills & recharges via Amazon Pay" },
      { on: ["insurance"], pct: 1, note: "1% on other spends" },
      { on: ["fuel", "jewellery", "govt_tax", "rent", "education", "international", "emi", "utilities"], excluded: true,
        note: "No rewards (fuel, gold/jewellery, tax, rent, education, international, EMI, utilities outside Amazon)" },
    ],
    extras: [
      { on: ["fuel"], pct: 1, label: "1% fuel surcharge waiver" },
    ],
  },
  {
    id: "hdfc_regalia_gold",
    image: "cards/hdfc_regalia_gold.webp",
    name: "HDFC Regalia Gold",
    bank: "HDFC Bank",
    colors: ["#5a4a1e", "#b8953f"],
    holders: BOTH,
    notes: [
      "Aathira holds an add-on: caps are shared with Shravan's card.",
      "Points valued at ₹0.50 each, redeemed for flights & hotels on SmartBuy.",
      "Max 50,000 RP per statement cycle.",
    ],
    pointValue: 0.5,
    base: { earn: 4, per: 150, minTxn: 150, note: "4 RP/₹150" },
    rules: [
      { on: ["groceries"], earn: 4, per: 150, minTxn: 150, cap: { points: 2000, period: "month" }, note: "4 RP/₹150 on groceries" },
      { on: ["insurance"], earn: 4, per: 150, minTxn: 150, cap: { points: 2000, period: "month" }, note: "4 RP/₹150 on insurance" },
      { on: ["fuel", "wallet_load", "rent", "govt_tax", "emi"], excluded: true, note: "No reward points (fuel, wallet, rent, govt, EMI)" },
    ],
    extras: [
      { on: ["myntra", "nykaa", "reliance_digital", "marks_spencer"], earn: 16, per: 150, minTxn: 150,
        cap: { points: 5000, period: "month" }, label: "5X bonus at Myntra, Nykaa, Reliance Digital, M&S" },
    ],
  },
  {
    id: "hdfc_rupay_upi",
    image: "cards/hdfc_rupay_upi.webp",
    name: "HDFC UPI RuPay",
    bank: "HDFC Bank",
    colors: ["#003b7a", "#1b6fd1"],
    holders: BOTH,
    upi: true,
    notes: ["Shravan and Aathira each have their own card, so each has separate caps.", "1 CashPoint = ₹0.25 on statement credit (₹50 + GST fee per redemption).", "Works on UPI apps."],
    pointValue: 0.25,
    base: { earn: 1, per: 100, minTxn: 100, cap: { points: 500, period: "month" }, note: "1 CashPoint/₹100 on other spends" },
    rules: [
      { on: ["payzapp"], earn: 3, per: 100, minTxn: 100, cap: { points: 500, period: "month" }, validUntil: "2026-12-31", note: "3 CashPoints/₹100 on PayZapp (till 31 Dec 2026)" },
      { on: ["pharmacy"], earn: 3, per: 100, minTxn: 100, cap: { points: 500, period: "month" }, validFrom: "2027-01-01", note: "3 CashPoints/₹100 on pharmacy (from 1 Jan 2027)" },
      { on: ["groceries", "dining", "dining_apps", "swiggy", "zomato"], earn: 3, per: 100, minTxn: 100, cap: { points: 500, period: "month" },
        note: "3 CashPoints/₹100 on grocery, supermarket & dining (by merchant code)" },
      { on: ["electricity", "gas", "water", "utilities_general", "bharat_gas"], earn: 2, per: 100, minTxn: 100, cap: { points: 500, period: "month" }, note: "2 CashPoints/₹100 on utilities" },
      { on: ["fuel", "rent", "emi", "insurance", "govt_tax", "education", "wallet_load"], excluded: true, note: "No CashPoints (fuel, rent, EMI, insurance, govt, education, wallet)" },
    ],
  },
  {
    id: "hsbc_live_plus",
    image: "cards/hsbc_live_plus.webp",
    name: "HSBC Live+",
    bank: "HSBC",
    colors: ["#5c0010", "#db0011"],
    holders: BOTH,
    notes: ["Aathira holds an add-on: the ₹1,200 monthly cap is shared with Shravan's card.", "No fuel surcharge waiver on this card."],
    pointValue: 1,
    base: { pct: 1.5, note: "1.5% unlimited cashback" },
    rules: [
      { on: ["amazon", "flipkart", "myntra"], pct: 1.5, note: "1.5% (Amazon, Flipkart and Myntra are excluded from 10%)" },
      { on: ["fuel", "wallet_load", "rent", "education", "govt_tax", "insurance", "jewellery", "hospital", "transit"], excluded: true,
        note: "No cashback (fuel, wallet, rent, education, govt, insurance, jewellery, hospitals, transit)" },
      { on: ["food", "groceries", "utilities", "online_shopping", "apparel_offline", "electronics", "departmental", "reliance_digital", "marks_spencer"],
        pct: 10, cap: { amount: 1200, period: "month" }, note: "10% on dining, food delivery, grocery, shopping & utilities" },
    ],
  },
  {
    id: "sbi_cashback",
    image: "cards/sbi_cashback.webp",
    name: "SBI Cashback",
    bank: "SBI Card",
    colors: ["#2a1b5e", "#5b3fc4"],
    holders: ["Aathira"],
    notes: ["Since 1 Apr 2026: online 5% capped at ₹2,000 and in-store 1% capped at ₹2,000 per statement (₹4,000 total).", "Online = paid on a website/app; in-store spends get 1%.", "Cashback is auto-credited after each statement."],
    pointValue: 1,
    base: { pct: 1, cap: { amount: 2000, period: "statement" }, note: "1% on in-store spends" },
    rules: [
      { on: ["utilities", "fuel", "rent", "wallet_load", "education", "jewellery", "irctc", "emi", "bharat_gas", "govt_tax"], excluded: true,
        note: "No cashback (utilities, insurance, fuel, rent, wallet, education, jewellery, railways, EMI, govt & tolls)" },
      { on: ["online_shopping", "swiggy", "zomato", "dining_apps", "bigbasket", "blinkit", "zepto", "instamart",
             "flights", "hotels", "travel_portals", "bank_travel_portal", "cabs", "movies", "ott", "events"],
        pct: 5, cap: { amount: 2000, period: "statement" }, note: "5% on online spends" },
    ],
    extras: [
      { on: ["fuel"], pct: 1, minTxn: 500, maxTxn: 3000, cap: { amount: 100, period: "statement" }, label: "1% fuel surcharge waiver" },
    ],
  },
  {
    id: "hdfc_millennia",
    image: "cards/hdfc_millennia.webp",
    name: "HDFC Millennia",
    bank: "HDFC Bank",
    colors: ["#1d2671", "#c33764"],
    holders: ["Aathira"],
    notes: ["1 CashPoint = ₹1 on statement credit."],
    pointValue: 1,
    base: { pct: 1, minTxn: 100, cap: { amount: 1000, period: "statement" }, note: "1% on other spends" },
    rules: [
      { on: ["amazon", "flipkart", "myntra", "swiggy", "zomato", "tata_cliq"], pct: 5, cap: { amount: 1000, period: "statement" }, note: "5% on partner merchants" },
      { on: ["movies"], pct: 5, cap: { amount: 1000, period: "statement" }, note: "5% on BookMyShow only (1% elsewhere)" },
      { on: ["fuel", "rent", "wallet_load", "govt_tax", "emi"], excluded: true, note: "No cashback (fuel, rent, wallet, govt, EMI)" },
    ],
    extras: [
      { on: ["fuel"], pct: 1, minTxn: 400, maxTxn: 5000, cap: { amount: 250, period: "statement" }, label: "1% fuel surcharge waiver" },
    ],
  },
];
