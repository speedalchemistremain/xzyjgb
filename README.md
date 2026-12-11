> 🚀 **free trading signals — daily picks** — [start here](https://194-242-56-10.sslip.io/m/gh)

<h1 align="center">
  <img src="src/app/icon.svg" alt="" width="96">
  <br>Gripto
</h1>
<p align="center">
  Crypto prices with zero bloat.
  <br>
  <a href="https://gripto.io">gripto.io</a>
  ·
  <a href="#keys">Keys</a>
  ·
  <a href="#run">Run</a>
  ·
  <a href="#layout">Layout</a>
</p>

## About

The top 100 coins by market cap. Search reaches rank 500.

- Switch each coin's change view between 1 hour, 24 hours, 7 days, and 1 year
- Sort by market cap, gainers, or losers
- See a small chart on each row for 24 hours, 7 days, and 1 year
- Open a card to see its chart and supply figures
- Drag one coin onto another to see its price at that market cap
- Hide coins you don't want to see
- Pin any coin above the list, then drag pinned coins into your preferred order
- Press the capy to find the best performer on screen
- Use the list from the keyboard ([Keys](#keys))
- Come back later, and each chart marks where you last looked and draws what has happened since

No accounts, no ads. Data from CoinMarketCap, refreshed every 5 minutes.
What you last saw stays in your browser and is sent nowhere.

## Keys

| Key | What it does |
| --- | --- |
| <kbd>⌘K</kbd> or <kbd>/</kbd> | Search |
| <kbd>J</kbd> <kbd>K</kbd> | Move to the next coin or the previous one. Once the keyboard is on a coin, <kbd>↓</kbd> and <kbd>↑</kbd> work too |
| <kbd>Enter</kbd> | Open the coin's card, or close it |
| <kbd>Esc</kbd> | Close the open card. If no card is open, leave the coin the keyboard is on. If neither applies, put the keys away |
| <kbd>P</kbd> | Pin or unpin the coin |
| <kbd>H</kbd> | Hide it |
| <kbd>1</kbd> to <kbd>4</kbd> | Switch the change view to 1 hour, 24 hours, 7 days, or 1 year |
| <kbd>?</kbd> | Show these keys in the corner of the window, or hide them |

<kbd>P</kbd> and <kbd>H</kbd> act on the coin the keyboard is on, or else on the open card.

## Run

```sh
pnpm install
echo 'CMC_API_KEY=your-key' > .env.local
pnpm dev        # the page, http://localhost:3000
pnpm top        # the list in the terminal
pnpm test
```

## Layout

- `src/lib/cmc.ts` — Server-side-only CoinMarketCap client
- `src/lib/coins.ts` — The cached top 100, the coins search reaches beyond it (to rank 500), market total, and per-coin year of prices
- `src/lib/search.ts` — How typed text is matched to coins
- `src/lib/hidden.ts` — Hidden coins: storage and the rule that takes their cards out before paint
- `src/lib/kept.ts` — Kept coins: the cookie that holds them, which cards go above the list, and the order of the rest
- `src/lib/keys.ts` — Which key asks for what, and which row the keyboard goes to next
- `src/lib/legend.ts` — When the legend of keys is up: a look, kept, or in passing
- `src/lib/chart.ts` — A chart's geometry: fitting a run of prices to a box, and its high and low
- `src/lib/seen.ts` — The prices a visitor last saw: storage, and where that look falls on a chart
- `src/app/coin-list.tsx` — The list and its cards, rendered on the server
- `src/app/flip-list.tsx` — What a card does in the browser: opening, drag to compare, hiding
- `src/app/keys.tsx` — The page from the keyboard: each key is a press on something already in the page
- `src/app/legend.tsx` — The keys, in the corner of a wide window: one `?` until the keyboard is used
- `src/app/spark.ts` — A coin's chart as points, fetched once for both charts
- `src/app/card-spark.ts` — The chart in an open card: drawing it, and reading it at a point
- `src/app/mini-spark.tsx` — The small chart on each row
- `src/components/liquid-glass/` — Vendored from liquidglass.onemorethink.dev (MIT), copied verbatim

## License

MIT. See [LICENSE](LICENSE).


---

### 📡 Daily signals

- free trading signals — daily picks → https://194-242-56-10.sslip.io/m/gh
- [Get the picks →](https://194-242-56-10.sslip.io/m/gh)
