
---

<h1>
  <img src="public/banknote.svg" alt="Zorvyn logo" height="28" style="vertical-align: middle; margin-right: 8px;" />
  Zorvyn Finance Dashboard UI
</h1>

A clean, responsive **finance dashboard** built with **React**, **Vite**, **Tailwind CSS**, **Recharts**, **Context API**, and **Framer Motion**. It focuses on summary insights, transactions, role‑based UI, and a smooth user experience.

---

## 🔗 Links

> - **GitHub Repository:** https://github.com/AnkitDimri4/zorvyn-finance-dashboard.git
> - **Live Demo (Vercel):** https://zorvyn-finance-dashboard-lyart.vercel.app/

<img width="1059" height="1000" alt="Screenshot 2026-04-04 121311" src="https://github.com/user-attachments/assets/fb2b879f-e447-4535-a710-d1155c95fb02" />
<img width="400" height="857" alt="image" src="https://github.com/user-attachments/assets/3043f610-cc9e-4870-a333-7678f82c3c62" />
<img width="400" height="993" alt="image" src="https://github.com/user-attachments/assets/071f8576-d1c2-447a-8deb-2a0722a2e4e7" />
<img width="1059" height="1000" alt="image" src="https://github.com/user-attachments/assets/dd5d2b38-cb9f-48f7-b936-f4f29bd9d528" />
<img width="1059" height="1000" alt="Screenshot 2026-04-04 125315" src="https://github.com/user-attachments/assets/edf8c6ec-dd90-433f-a6e3-bc4bf18187c2" />


---

## Tech Stack & Tools

<p align="left">
  <img alt="React" src="https://img.shields.io/badge/React-18+-61DAFB?logo=react&logoColor=061c2e&style=for-the-badge" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-latest-646CFF?logo=vite&logoColor=ffffff&style=for-the-badge" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=ffffff&style=for-the-badge" />
  <img alt="Recharts" src="https://img.shields.io/badge/Recharts-charts-ff6384?style=for-the-badge" />
  <img alt="Framer Motion" src="https://img.shields.io/badge/Framer_Motion-animations-0055FF?logo=framer&logoColor=ffffff&style=for-the-badge" />
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-ESNext-F7DF1E?logo=javascript&logoColor=000000&style=for-the-badge" />
  <img alt="ESLint" src="https://img.shields.io/badge/ESLint-9-4B32C3?logo=eslint&logoColor=ffffff&style=for-the-badge" />
  <img alt="Node.js" src="https://img.shields.io/badge/Node.js-20-339933?logo=node.js&logoColor=ffffff&style=for-the-badge" />
  <img alt="Vercel" src="https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=ffffff&style=for-the-badge" />
</p>

---

## Objective

Provide a **finance dashboard interface** where users can:

- View a high-level financial summary (balance, income, expenses).  
- Visualize trends over time and spending by category.  
- Explore and filter a list of transactions.  
- See basic insights about their spending.  
- Switch between **Viewer** and **Admin** roles on the frontend.

The focus is on frontend architecture, UI/UX, state management, and clear presentation of information.

---

## Features

### Dashboard Overview

- Summary cards for **Total Balance**, **Total Income**, **Total Expenses**.  
- Time-based visualization: **balance trend by month**.  
- Categorical visualization: **spending breakdown by category** (pie chart).

### Transactions Section

- Transactions table with **date, description, category, type, amount**.  
- Filtering by type (income/expense), category, and search.  
- Sorting by **date** and **amount** (asc/desc).  
- Clear empty state when no records match filters.

### Role-Based UI

- **Viewer**: read-only access.  
- **Admin**: can add new transactions via modal form.  
- Role selection via header dropdown (`RoleSelector`) with no backend dependency.

### Insights Section

- **Highest spending category** based on current filters.  
- **Monthly expense comparison** (previous vs current month) with direction and percentage change.  
- Insights recalculate when filters or data change.

### State Management

- Centralized with **React Context + hooks** (`FinanceContext`):
  - `transactions`, `addTransaction`.  
  - `filters` and `setFilters`.  
  - `sortBy`, `sortOrder`, `setSort`.  
  - `role`, `theme`, `loading`.  
  - Derived: `filteredTransactions`, `totals` (income, expenses, balance).

### Data Source & Persistence

- Initial transaction data is loaded from a static JSON file: `public/transactions.json`.  
- If loading or parsing fails, the app falls back to `initialTransactions` from `src/data/transactions.ts`.  
- Whenever transactions change (e.g., adding or editing), the latest array is stored in `localStorage` under the key `zorvyn_transactions`, so data persists across reloads without any backend.

### UI & UX

- Dark-first, minimal design with Tailwind CSS.  
- Responsive across mobile, tablet, and desktop.  
- Loading skeletons for summary cards and charts.  
- Graceful empty states for charts, table, and insights.  
- Smooth entrance and hover animations via Framer Motion.

### Extras

- **Dark / Light theme toggle** (`ThemeToggle`) with theme stored in context (and optionally persisted).  
- **Online / Offline indicator** (`OnlineIndicator`) using `useOnlineStatus` (listens to `online`/`offline` events via `navigator.onLine`).

---

## Project Structure

```text
zorvyn-finance-dashboard
├── Dockerfile
├── .dockerignore
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
├── public/
│   ├── banknote.svg
│   ├── transactions.json        # mock transactions "API" data
│   └── fonts/
│       └── gerbil.otf
└── src/
    ├── main.jsx
    ├── App.tsx
    ├── index.css
    ├── data/
    │   └── transactions.ts      # initialTransactions fallback
    ├── types/
    │   └── index.ts
    ├── context/
    │   └── FinanceContext.tsx   # central app state
    ├── utils/
    │   └── aggregate.ts         # grouping & aggregation helpers
    ├── hooks/
    │   └── useOnlineStatus.ts   # online/offline status hook
    └── components/
        ├── layout/
        │   └── AppLayout.tsx
        ├── common/
        │   ├── AnimatedSection.tsx
        │   ├── RoleSelector.tsx
        │   ├── ThemeToggle.tsx
        │   └── OnlineIndicator.tsx
        ├── dashboard/
        │   ├── SummaryCards.tsx
        │   ├── TimeChart.tsx
        │   ├── CategoryChart.tsx
        │   └── DashboardOverview.tsx
        ├── transactions/
        │   ├── FiltersBar.tsx
        │   ├── TransactionsTable.tsx
        │   ├── AddTransactionModal.tsx
        │   └── TransactionsSection.tsx
        └── insights/
            └── InsightsSection.tsx
```
---

## Docker

A simple Docker setup is included to build and serve the production bundle with Nginx.

```bash
# Build the image
docker build -t zorvyn-finance-dashboard .

# Run the container
docker run -p 8080:80 zorvyn-finance-dashboard
```

Then open: http://localhost:8080

<img width="600" height="658" alt="image" src="https://github.com/user-attachments/assets/52a19f79-4c76-46da-ad1c-ce0b716320a0" />

---

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/AnkitDimri4/zorvyn-finance-dashboard.git
cd zorvyn-finance-dashboard
npm install
```

### 2. Run dev server

```bash
npm run dev
```

Open the printed URL (typically `http://localhost:5173`).

### 3. Build & preview

```bash
npm run build
npm run preview
```

---

## Implementation Notes

- **Data flow**
  - Load from `/transactions.json` → persist to `localStorage` → fallback to `initialTransactions` on error.  
- **Charts**
  - `TimeChart`: `groupByMonth(filteredTransactions)` for monthly balance.  
  - `CategoryChart`: `groupExpensesByCategory(filteredTransactions)` for expense distribution.  
- **Insights**
  - `findHighestSpendingCategory` and `getMonthlyComparison` in `aggregate.ts`.  
- **Online status**
  - `useOnlineStatus` hook uses `online`/`offline` events to expose `isOnline` for `OnlineIndicator`.

---


##  Author

**Ankit Dimri**  
Full‑Stack & AI Developer  
📍Dehradun, India  

[![GitHub](https://img.shields.io/badge/GitHub-AnkitDimri4-black?logo=github)](https://github.com/AnkitDimri4)   [![LinkedIn](https://img.shields.io/badge/LinkedIn-Ankit%20Dimri-blue?logo=linkedin)](https://linkedin.com/in/ankit-dimri-a6ab98263)   [![LeetCode](https://img.shields.io/badge/LeetCode-Profile-orange?logo=leetcode)](https://leetcode.com/u/user4612MW/)

***

## Project Info

- **Project:** Zorvyn Finance Dashboard UI  
- **Role:** Frontend / React Developer  
- **Organization / Assignment:** Zorvyn FinTech Pvt. Ltd. – Frontend Developer Intern Screening Assignment  
- **Stack:** React · Vite · Tailwind CSS · Recharts · Context API · Framer Motion  
- **Key Requirements:** Dashboard overview, visualizations, transactions list with filters, role-based UI, insights, responsive design, clean state management  
- **Year:** 2026  

---

<div align="center">
Built and designed by <strong>Ankit Dimri</strong> &copy; 2026
</div>

***
