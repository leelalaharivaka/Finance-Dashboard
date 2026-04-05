export const initialTransactions = [
  { id: '1', date: '2026-04-01', amount: 3500, category: 'Salary', type: 'income', description: 'Monthly Salary' },
  { id: '2', date: '2026-04-02', amount: -120.50, category: 'Groceries', type: 'expense', description: 'Supermarket' },
  { id: '3', date: '2026-04-03', amount: -45.00, category: 'Transport', type: 'expense', description: 'Uber/Bus' },
  { id: '4', date: '2026-04-05', amount: -1500.00, category: 'Housing', type: 'expense', description: 'Rent' },
  { id: '5', date: '2026-04-10', amount: -65.99, category: 'Utilities', type: 'expense', description: 'Electricity Bill' },
  { id: '6', date: '2026-04-12', amount: 200, category: 'Freelance', type: 'income', description: 'Web Design Project' },
  { id: '7', date: '2026-04-15', amount: -85.00, category: 'Entertainment', type: 'expense', description: 'Movie & Dinner' },
  { id: '8', date: '2026-04-18', amount: -30.00, category: 'Subscription', type: 'expense', description: 'Streaming Services' },
  { id: '9', date: '2026-04-22', amount: -15.50, category: 'Dining', type: 'expense', description: 'Coffee Shop' },
  { id: '10', date: '2026-04-25', amount: -200.00, category: 'Shopping', type: 'expense', description: 'New Shoes' },
  { id: '11', date: '2026-03-01', amount: 3500, category: 'Salary', type: 'income', description: 'Monthly Salary' },
  { id: '12', date: '2026-03-05', amount: -1400.00, category: 'Housing', type: 'expense', description: 'Rent' },
  { id: '13', date: '2026-03-10', amount: -300.00, category: 'Groceries', type: 'expense', description: 'Monthly Groceries' },
  { id: '14', date: '2026-03-20', amount: -150.00, category: 'Transport', type: 'expense', description: 'Fuel & Transit' },
  { id: '15', date: '2026-03-28', amount: -120.00, category: 'Entertainment', type: 'expense', description: 'Weekend Trip' },
];

export const categories = [
  'Salary', 'Freelance', 'Investment', // Income
  'Housing', 'Groceries', 'Transport', 'Utilities', 'Entertainment', 'Subscription', 'Dining', 'Shopping', 'Other' // Expense
];

// Helper to calculate total balance, income, expenses
export const calculateSummary = (transactions) => {
  return transactions.reduce((acc, curr) => {
    if (curr.type === 'income') {
      acc.income += curr.amount;
      acc.balance += curr.amount;
    } else {
      acc.expenses += Math.abs(curr.amount);
      acc.balance -= Math.abs(curr.amount);
    }
    return acc;
  }, { balance: 0, income: 0, expenses: 0 });
};
