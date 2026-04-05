# Finance Dashboard UI

A beautifully designed, responsive Finance Dashboard built as a frontend developer intern assignment. This project uses purely functional components and hooks to render a user-friendly mock financial interface.

## 🚀 Live Demo Setup
This is a standard React + Vite application. 

```bash
# Navigate to project
cd finance-dashboard

# Install dependencies (already installed during scaffolding, but ensure they are there)
npm install

# Run the dev server
npm run dev
```

## ✨ Features Implemented

1. **Dashboard Overview**
   - Summary Cards (Total Balance, Total Income, Total Expenses) calculating dynamically.
   - Balance Trend Area Chart demonstrating time-based tracking.
   - Categorical Spending Pie Chart highlighting category expenditure.
2. **Transactions Table**
   - Date, Description, Category, Type, and Amount columns.
   - Global search input (by description & category).
   - Filters by transaction type (All, Income, Expense) and Sorting by date (Newest vs Oldest).
3. **Role-Based UI**
   - *Viewer*: Can analyze visual data, slice filters, search and export. Cannot add or delete.
   - *Admin*: Can edit, add, and permanently delete transactions directly in the layout.
   - Role can be toggled via the Sidebar's toggle switch.
4. **Insights Generation**
   - Actionable data derived directly from the application state (e.g. highest spending category, Month-over-Month comparison, Savings rate metric).
5. **State Management**
   - React Context API (`FinanceContext`) gracefully serving a single source of truth across all views.
6. **Polished Options**
   - Built a custom **Dark Mode** toggle leveraging CSS Variables.
   - 100% Responsive UI, adapting structurally down to mobile viewpoints.
   - CSV Export engine processing live filtered data straight into `.csv` files.
   - Custom pure CSS styles (`index.css`) rather than relying purely on utility frameworks, showcasing strong fundamental CSS architectural knowledge.

## 🛠️ Tech Stack
- React 18
- Vite
- Recharts (for Data visualization)
- Lucide-React (for clean SVG icons)
- date-fns (for reliable semantic date parsing without payload bloat)

This project focused intensely on creating a "WOW" factor using modern Glassmorphism-inspired flat design with semantic spacing, rigorous typography contrast checks, and a fluid user experience without reliance on heavy component frameworks.
