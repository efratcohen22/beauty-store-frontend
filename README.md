# Beauty Store: frontend

A Hebrew, right-to-left storefront for home and design products, built with React. It works with [beauty-store-backend](https://github.com/efratcohen22/beauty-store-backend), an Express and MongoDB API.

![Home page](./screenshots/homepage.png)

## What works

| Area | Status |
|---|---|
| Home page with featured products | Loads from the API |
| Product catalog with category filter | Loads from the API |
| Product detail page | Loads from the API |
| Cart (add, update, remove, totals) | Client side, kept in React state |
| Contact form | Submits to the API |
| Checkout | Form and order summary only. Submission is simulated, and no order or payment is sent |
| Login and registration pages | Placeholders. The API supports both, but the UI is not built yet |

There is no hosted demo. The catalog needs the backend running locally.

## Architecture

```mermaid
flowchart LR
    Pages["Pages<br/>React Router"] --> Cart["CartContext<br/>useReducer"]
    Pages -->|fetch| API["beauty-store-backend<br/>Express API"]
    API --> DB[("MongoDB")]
```

- `src/pages/`: one component per route
- `src/components/`: header, footer, product card
- `src/context/CartContext.jsx`: cart state and actions
- `src/config.js`: API base URL

## Stack

React 19, React Router 7, Vite 6, Lucide icons, and CSS.

## Run locally

Requires Node.js 20 or later and a running backend ([setup](https://github.com/efratcohen22/beauty-store-backend#run-locally)).

```bash
npm ci
npm run dev    # http://localhost:5173
```

| Variable | Default | Purpose |
|---|---|---|
| `VITE_API_URL` | `http://localhost:5000` | Base URL of the API |

Other commands: `npm test`, `npm run build`, and `npm run lint`. The tests cover the cart and the catalog against a stubbed API, and GitHub Actions runs all three on every pull request.

## Screenshots

| Catalog | Product | Cart |
|---|---|---|
| ![Catalog](./screenshots/products.png) | ![Product](./screenshots/product-detail.png) | ![Cart](./screenshots/cart.png) |

## Limitations and next steps

- Connect login, registration, and checkout to the existing API endpoints.
- Persist the cart. It resets on a page reload.
- Show an error message when the API is unreachable. Today the list stays empty.
- Add tests for the product, contact, and checkout pages.
