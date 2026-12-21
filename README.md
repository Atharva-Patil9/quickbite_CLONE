# QuickBite 🍔

> **Skip the queue. Order ahead. Walk straight to pickup.**

QuickBite is a college canteen food-ordering web app built entirely with vanilla HTML, CSS, and JavaScript — no frameworks, no build step, just open `index.html` and go.

-----

## ✨ Features

| Area | What it does |
|---|---|
| **Canteen Listing** | Browse all canteens with live busy/quiet status and item count |
| **Menu & Cart** | Filter by category / veg/non-veg, add items, cross-canteen guard |
| **Order Flow** | Place order → get estimated wait time → real-time status badge |
| **My Orders** | Full order history with star ratings |
| **Staff Dashboard** | Per-canteen order queue, mark ready/done, toggle item availability, analytics |
| **Add Canteen** | Register a new canteen + seed its menu from a photo picker |
| **Cross-tab sync** | Changes in one tab reflect instantly in others via `localStorage` events |

---

## 🗂️ Project Structure

```
quickbite/
├── index.html          # Home — canteen listing
├── menu.html           # Canteen menu + cart sidebar
├── cart.html           # Cart review + order placement
├── order.html          # Order status / tracking
├── my-orders.html      # Customer order history
├── dashboard.html      # Staff dashboard (orders + analytics)
├── add-canteen.html    # Add a new canteen
├── css/
│   └── style.css       # Single design-system stylesheet
├── js/
│   ├── data.js         # localStorage data layer (Store API + seed data)
│   └── icons.js        # SVG icon helpers
└── images/             # Local food & canteen photos (34 JPEGs)
```

---

## 🚀 Getting Started

No install, no build tool.

```bash
git clone https://github.com/<your-username>/quickbite.git
cd quickbite
```

Then open **`index.html`** in any modern browser.

> **Tip — avoid CORS quirks with file:// links**: use a tiny local server instead.
>
> ```bash
> # Python 3
> python -m http.server 8080
>
> # Node (npx)
> npx serve .
> ```
> Then visit `http://localhost:8080`.

---

## 🗄️ Data Layer

All data lives in **`localStorage`** — nothing is sent to a server.

| Key | Contents |
|---|---|
| `qb_canteens` | Array of canteen objects |
| `qb_menu` | Array of menu items |
| `qb_orders` | All placed orders |
| `qb_cart` | Active cart (canteen + item quantities) |
| `qb_my_orders` | Order IDs belonging to the current "user" |

The `Store` object in [`js/data.js`](js/data.js) is the single source of truth — read/write everything through it.

Seed data (6 canteens, 53 menu items) is written on first load and versioned with `qb_seed_version`.

---

## 🖥️ Pages at a Glance

| Page | URL | Role |
|---|---|---|
| Home | `index.html` | Browse & search canteens |
| Menu | `menu.html?canteen=<id>` | View menu, manage cart |
| Cart | `cart.html` | Review order, place it |
| Order | `order.html?id=<orderId>` | Live order status |
| My Orders | `my-orders.html` | History + ratings |
| Dashboard | `dashboard.html?canteen=<id>` | Staff queue + analytics |
| Add Canteen | `add-canteen.html` | Register canteen + menu |

---

## 🛠️ Tech Stack

- **HTML5** — semantic markup, no frameworks
- **CSS3** — CSS custom properties, grid, flexbox, animations (`css/style.css`)
- **Vanilla JavaScript** (ES6+) — no transpilation needed
- **localStorage** — client-side persistence + cross-tab events

---

## 🤝 Contributing

1. Fork the repo and create a feature branch (`git checkout -b feat/my-feature`)
2. Commit your changes (`git commit -m "feat: add my feature"`)
3. Push to the branch (`git push origin feat/my-feature`)
4. Open a Pull Request

Please keep pull requests focused — one feature or fix per PR.

---

## 📄 License

[MIT](LICENSE)
