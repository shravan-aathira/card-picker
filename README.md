# Card Picker

Pick a spend category and the app shows the best credit card for it (Primary and Secondary), ranked by effective % return.

## Run
    cd card-picker && python3 -m http.server 8000
Open http://localhost:8000. On an iPhone on the same Wi-Fi, open http://<your-computer-ip>:8000 in Safari, then Share → Add to Home Screen.

## Files
- `data/categories.js`: spend categories, arranged as groups and items
- `data/cards.js`: your cards and reward rules (schema documented at the top). Set `CARDS_ARE_SAMPLE = false` once real cards are in.
- `engine.js`: ranking logic. A rule on a specific item wins over a rule on its group, which wins over the card's base rate. Extras such as a fuel surcharge waiver stack on top. Caps and min/max transaction limits apply when an amount is entered.
