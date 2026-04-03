
# 

Finance dashboard UI assignment for the **Frontend Developer Intern** position at **Zorvyn FinTech Pvt. Ltd.**  
This project is a clean, responsive finance dashboard built with **React**, **Vite**, **Tailwind CSS**, **Recharts**, and **Context API**, focused on summary insights, transactions, and role-based UI.

***

## 🔗 Assignment & Live Links

> - **Assignment Portal:** (Zorvyn Screening Portal link)  
> - **GitHub Repository:**  `https://github.com/AnkitDimri4/zorvyn-finance-dashboard.git`  
> - **Live Demo (Vercel):**  ``  


***

## Tech Stack & Tools

<p align="left">
  <img alt="React" src="https://img.shields.io/badge/React-18+-61DAFB?logo=react&logoColor=061c2e&style=for-the-badge" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-latest-646CFF?logo=vite&logoColor=ffffff&style=for-the-badge" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=ffffff&style=for-the-badge" />
  <img alt="Recharts" src="https://img.shields.io/badge/Recharts-charts-ff6384?style=for-the-badge" />
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-ESNext-F7DF1E?logo=javascript&logoColor=000000&style=for-the-badge" />
  <img alt="ESLint" src="https://img.shields.io/badge/ESLint-9-4B32C3?logo=eslint&logoColor=ffffff&style=for-the-badge" />
  <img alt="Node.js" src="https://img.shields.io/badge/Node.js-20-339933?logo=node.js&logoColor=ffffff&style=for-the-badge" />
  <img alt="Vercel" src="https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=ffffff&style=for-the-badge" />
</p>

***

## Objective

Build a simple but expressive **finance dashboard interface** that allows a user to:

- View a high-level financial summary (balance, income, expenses).  
- Visualize trends over time and spending by category.  
- Explore and filter a list of transactions.  
- See basic **insights** about their spending.  
- Experience a **role-based UI** (Viewer vs Admin) simulated purely on the frontend.

The focus is on **frontend architecture**, UI/UX, state management, and clear presentation of information.

***

## Features

- **Dashboard Overview**
  - Summary cards for **Total Balance**, **Total Income**, **Total Expenses**.
  - Time-based chart showing **balance trend by month**.
  - Category-wise chart showing **spending breakdown** by category.

- **Transactions Section**
  - Transactions list with **date, description, category, type, amount**.
  - **Filtering** by type (income/expense), category, and text search.
  - **Sorting** by date and amount (toggle asc/desc).
  - Emptystate messaging when filters match no records.

- **Role-Based UI (Viewer vs Admin)**
  - **Viewer**: read-only dashboard, cannot modify data.
  - **Admin**: can add new transactions using a modal form.
  - Role selection via a dropdown in the header, no backend required.

- **Insights Section**
  - **Highest spending category** insight based on current filters.
  - **Monthly expense comparison** (previous month vs current month) with direction and percentage change.
  - Insights update dynamically when filters change.

- **State Management**
  - Centralized state using **React Context + hooks**:
    - Transactions data
    - Filters and sorting
    - Selected role
    - Derived data (filtered list, totals, chart data, insights)

- **UI & UX**
  - Clean dark-theme design with Tailwind CSS.
  - Responsive layout for **mobile, tablet, and desktop**.
  - Handling of **empty data** cases for charts, table, and insights.
  - Subtle hover and layout polish for cards, buttons, and table rows.

*(If you added extras like localStorage or export CSV, list them here too.)*

***

## Project Structure

```text
zorvyn-finance-dashboard
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
├── .gitignore
├── public/
│   ├── banknote.svg
│   └── fonts/
│       └── gerbil.otf
└── src/
    ├── main.jsx
    ├── App.tsx (or App.jsx)
    ├── index.css
    ├── data/
    │   └── transactions.ts
    ├── types/
    │   └── index.ts
    ├── context/
    │   └── FinanceContext.tsx
    ├── utils/
    │   └── aggregate.ts
    └── components/
        ├── layout/
        │   └── AppLayout.tsx
        ├── common/
        │   └── RoleSelector.tsx
        ├── dashboard/
        │   ├── SummaryCards.tsx
        │   ├── TimeChart.tsx
        │   └── CategoryChart.tsx
        ├── transactions/
        │   ├── FiltersBar.tsx
        │   ├── TransactionsTable.tsx
        │   └── TransactionsSection.tsx
        └── insights/
            └── InsightsSection.tsx
```

***

## Getting Started (Local Development)

### 1. Clone the repository

```bash
git clone https://github.com/AnkitDimri4/zorvyn-finance-dashboard.git
cd zorvyn-finance-dashboard
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

Vite will print a local URL, for example:

- http://localhost:5173

Open it in your browser to view the dashboard.

***

##  Build & Preview

### Build for production

```bash
npm run build
```

- Output is generated in the `dist/` folder.

### Preview the production build

```bash
npm run preview
```

This serves the built app locally so you can test the production bundle.

***

## Implementation Notes

- **Data & Mocking**
  - All transactions are mock data, defined in `src/data/transactions.ts`.
  - Data spans multiple months and categories to support time-based and category-based insights.
  - No backend; everything is handled in-memory on the client.

- **State Management**
  - `FinanceContext` holds:
    - `transactions`, `addTransaction` (for admin).
    - `filters` (type, category, search) and `setFilters`.
    - Sorting state (`sortBy`, `sortOrder`) and `setSort`.
    - Derived `filteredTransactions` and `totals` (income, expenses, balance).
  - Components consume context via a custom `useFinance` hook.

- **Charts**
  - **TimeChart** uses Recharts' `LineChart` to visualize balance trend per month, with `groupByMonth` utility.
  - **CategoryChart** uses `PieChart` to show spending distribution across categories, based on expenses only. [refine](https://refine.dev/blog/recharts/)

- **Insights**
  - Highest spending category is computed by aggregating expenses per category and picking the maximum.
  - Monthly comparison:
    - Groups expenses by month.
    - Compares the last two months and calculates direction and percentage change. [quadratichq](https://www.quadratichq.com/use-cases/category-spend-analysis-spot-overspending-save)

- **Role-Based UI**
  - Role is stored in context (`viewer` or `admin`).
  - Header `RoleSelector` allows switching between roles.
  - Admin sees the **Add transaction** button and modal; viewer does not.
  - This simulates RBAC behavior without backend logic. [dev](https://dev.to/victoryndukwu/a-practical-guide-to-role-based-permissions-in-react-1g4m)

- **Responsiveness & UX**
  - Layout built with Tailwind CSS responsive utilities.
  - Charts and table are wrapped in responsive containers.
  - Empty states for charts, table, and insights when filters remove all data or when there is not enough data.

***

##  How to Review

For the reviewer (Zorvyn FinTech):

1. **Explore the live dashboard**
   - Switch between **Viewer** and **Admin** roles.
   - Add a transaction as Admin and observe updates in cards, charts, table, and insights.

2. **Test transactions**
   - Filter by type (income/expense), category, and search term.
   - Sort by amount/date and verify order changes correctly.
   - Check empty-state behavior by making filters very restrictive.

3. **Check charts & insights**
   - Confirm that the time-based chart and category chart respond to filters.
   - Review the highest spending category and monthly comparison text for correctness.

4. **Review code structure**
   - Look at `FinanceContext` for state management.
   - Inspect `dashboard`, `transactions`, and `insights` components for separation of concerns and reuse.
   - Check utility functions in `utils/aggregate.ts` for data transformations.

***

##  Author

**Ankit Dimri**  
Full‑Stack & AI Developer  
📍Dehradun, India  

[![GitHub](https://img.shields.io/badge/GitHub-AnkitDimri4-black?logo=github)](https://github.com/AnkitDimri4)   [![LinkedIn](https://img.shields.io/badge/LinkedIn-Ankit%20Dimri-blue?logo=linkedin)](https://linkedin.com/in/ankit-dimri-a6ab98263)   [![LeetCode](https://img.shields.io/badge/LeetCode-Profile-orange?logo=leetcode)](https://leetcode.com/u/user4612MW/)


***

##  Project Info

- **Project:** Zorvyn Finance Dashboard UI  
- **Role:** Frontend / React Developer  
- **Organization / Assignment:** Zorvyn FinTech Pvt. Ltd. – Frontend Developer Intern Screening Assignment  
- **Stack:** React · Vite · Tailwind CSS · Recharts · Context API  
- **Key Requirements:** Dashboard overview, visualizations, transactions list with filters, role-based UI, insights, responsive design, clean state management  
- **Year:** 2026

***

<div align="center">
Built and designed by <strong>Ankit Dimri</strong> &copy; 2026
</div>

***
