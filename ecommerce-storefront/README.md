# Nova — E-Commerce Storefront

A responsive React storefront built for Milestone Project 2. Product information is fetched dynamically from the Fake Store API.

## Features
- Product listing from Fake Store API
- Product detail route (`/product/:id`)
- Search by product title
- Category filtering and price/rating sorting
- Add to cart, quantity controls, remove item and automatic totals
- Live cart badge
- Cart and wishlist saved in localStorage
- Responsive layout for desktop, tablet and mobile
- Loading, error, empty-cart and 404 states
- Light/dark theme toggle

## Tech stack
React, Vite, React Router, Context API, useState, useEffect, custom hook, Fetch API, localStorage and plain CSS.

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Open the terminal and run:

```bash
npm install
npm run dev
```

4. Open the local URL shown in the terminal (usually http://localhost:5173).

## Build
```bash
npm run build
npm run preview
```

## API
- `https://fakestoreapi.com/products`
- `https://fakestoreapi.com/products/categories`
- `https://fakestoreapi.com/products/:id`

The cart is managed in React Context and localStorage. No real payment processing is connected.

## Deploy to Vercel
1. Push this project to a public GitHub repository.
2. Sign in at https://vercel.com and choose **Add New → Project**.
3. Import your GitHub repository.
4. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
5. Click Deploy. Copy the live URL.

## GitHub commit history
Create meaningful commits as you complete each stage. Example:
1. Initialize Vite React project
2. Add global styles and layout
3. Add store context
4. Add API product hook
5. Build navigation header
6. Build product card
7. Add product listing page
8. Add search and category filter
9. Add product sorting
10. Build product details page
11. Add cart actions and totals
12. Persist cart with localStorage
13. Add wishlist
14. Add responsive styling and README

Do not create fake commit history; make each commit after the corresponding work.

## Screenshots
Add your own desktop and mobile screenshots in a `screenshots/` folder after running the app, then embed them here.

## AI usage note
AI assistance was used to help scaffold the project, explain implementation choices, and debug code. Review and understand every component before submission.
