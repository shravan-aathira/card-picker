// Spend categories.
// Each item belongs to a group. Card rules can target an item id (most specific),
// a group id (applies to every item in that group), or "default".
// Lookup order for a spend: item id -> group id -> card base rate.
window.CATEGORY_GROUPS = [
  { id: "fuel", name: "Fuel", icon: "⛽", items: [
    { id: "fuel_bpcl", name: "Fuel (BPCL)" },
    { id: "fuel_non_bpcl", name: "Fuel (Non-BPCL)", hint: "HPCL, IOCL, Shell, Nayara" },
    { id: "ev_charging", name: "EV Charging" },
  ]},
  { id: "online_shopping", name: "Online Shopping", icon: "🛒", items: [
    { id: "amazon", name: "Amazon" },
    { id: "flipkart", name: "Flipkart" },
    { id: "myntra", name: "Myntra" },
    { id: "ajio", name: "Ajio" },
    { id: "nykaa", name: "Nykaa" },
    { id: "tata_cliq", name: "Tata CLiQ / Tata Neu" },
    { id: "meesho", name: "Meesho" },
    { id: "online_other", name: "Other Online Shopping" },
  ]},
  { id: "food", name: "Food & Dining", icon: "🍽️", items: [
    { id: "swiggy", name: "Swiggy" },
    { id: "zomato", name: "Zomato" },
    { id: "dining", name: "Restaurants / Dine-in" },
    { id: "dining_apps", name: "Dining Apps", hint: "EazyDiner, District, Dineout" },
  ]},
  { id: "groceries", name: "Groceries", icon: "🥦", items: [
    { id: "bigbasket", name: "BigBasket" },
    { id: "blinkit", name: "Blinkit" },
    { id: "zepto", name: "Zepto" },
    { id: "instamart", name: "Swiggy Instamart" },
    { id: "supermarket", name: "Supermarkets (Offline)", hint: "DMart, Reliance Smart, More" },
  ]},
  { id: "travel", name: "Travel", icon: "✈️", items: [
    { id: "flights", name: "Flights (Airline Direct)" },
    { id: "hotels", name: "Hotels (Direct)" },
    { id: "travel_portals", name: "Travel Portals", hint: "MakeMyTrip, Cleartrip, Yatra, Ixigo" },
    { id: "bank_travel_portal", name: "Bank Reward Portal", hint: "SmartBuy, Axis Travel Edge, etc." },
    { id: "irctc", name: "IRCTC / Train" },
    { id: "cabs", name: "Cabs", hint: "Uber, Ola, Rapido" },
    { id: "transit", name: "Metro / Bus / Transit" },
    { id: "international", name: "International / Forex Spends" },
  ]},
  { id: "utilities", name: "Utilities & Bills", icon: "💡", items: [
    { id: "utilities_general", name: "Utilities (General)" },
    { id: "electricity", name: "Electricity" },
    { id: "mobile_broadband", name: "Mobile / Broadband / DTH" },
    { id: "gas", name: "Gas (LPG / Piped)" },
    { id: "bharat_gas", name: "Bharat Gas", hint: "Booked on Bharat Gas website/app" },
    { id: "amazon_pay_bills", name: "Bills via Amazon Pay", hint: "Recharges & bills paid in the Amazon app" },
    { id: "water", name: "Water" },
    { id: "insurance", name: "Insurance Premium" },
  ]},
  { id: "payments", name: "Payments", icon: "🏦", items: [
    { id: "rent", name: "Rent Payment" },
    { id: "education", name: "Education Fees" },
    { id: "wallet_load", name: "Wallet Load", hint: "Paytm, Amazon Pay, PhonePe" },
    { id: "govt_tax", name: "Govt / Tax Payments" },
    { id: "upi_credit", name: "UPI (RuPay Credit)", requires: "upi", hint: "Only RuPay cards work on UPI" },
    { id: "payzapp", name: "PayZapp" },
    { id: "emi", name: "EMI Purchases" },
  ]},
  { id: "entertainment", name: "Entertainment", icon: "🎬", items: [
    { id: "movies", name: "Movies", hint: "BookMyShow, PVR INOX" },
    { id: "ott", name: "OTT Subscriptions", hint: "Netflix, Prime, Hotstar" },
    { id: "events", name: "Events / Concerts" },
  ]},
  { id: "lifestyle", name: "Lifestyle", icon: "🛍️", items: [
    { id: "apparel_offline", name: "Apparel (Offline)" },
    { id: "electronics", name: "Electronics" },
    { id: "reliance_digital", name: "Reliance Digital" },
    { id: "marks_spencer", name: "Marks & Spencer" },
    { id: "jewellery", name: "Jewellery" },
    { id: "departmental", name: "Departmental Stores" },
  ]},
  { id: "health", name: "Health", icon: "💊", items: [
    { id: "pharmacy", name: "Pharmacy", hint: "Apollo, PharmEasy, 1mg" },
    { id: "hospital", name: "Hospital / Clinic" },
    { id: "fitness", name: "Gym / Fitness" },
  ]},
  { id: "other", name: "Other", icon: "💳", items: [
    { id: "general", name: "Everything Else" },
  ]},
];
