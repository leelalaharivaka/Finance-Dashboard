import { useMemo } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { TrendingUp, TrendingDown, AlertCircle, Award } from 'lucide-react';
import { format, parseISO, startOfMonth, subMonths, isSameMonth } from 'date-fns';

export const InsightsPanel = () => {
    const { transactions } = useFinance();

    const insights = useMemo(() => {
        if (transactions.length === 0) return [];

        const results = [];

        // 1. Highest Spending Category
        const expenses = transactions.filter(t => t.type === 'expense');
        const categoryTotals = expenses.reduce((acc, curr) => {
            acc[curr.category] = (acc[curr.category] || 0) + Math.abs(curr.amount);
            return acc;
        }, {});

        let highestCategory = null;
        let highestAmount = 0;

        Object.entries(categoryTotals).forEach(([cat, amt]) => {
            if (amt > highestAmount) {
                highestAmount = amt;
                highestCategory = cat;
            }
        });

        if (highestCategory) {
            results.push({
                id: 'highest-spending',
                title: 'Highest Spending',
                value: highestCategory,
                subtext: `$${highestAmount.toFixed(2)} spent overall`,
                icon: <TrendingDown size={24} />,
                colorClass: 'icon-red'
            });
        }

        // 2. Monthly Comparison (This Month vs Last Month)
        const now = new Date();
        const currentMonthExpenses = expenses.filter(t => isSameMonth(parseISO(t.date), now))
            .reduce((sum, t) => sum + Math.abs(t.amount), 0);

        const lastMonth = subMonths(now, 1);
        const lastMonthExpenses = expenses.filter(t => isSameMonth(parseISO(t.date), lastMonth))
            .reduce((sum, t) => sum + Math.abs(t.amount), 0);

        if (lastMonthExpenses > 0) {
            const diff = currentMonthExpenses - lastMonthExpenses;
            const percentChange = ((diff / lastMonthExpenses) * 100).toFixed(1);

            results.push({
                id: 'monthly-comp',
                title: 'Monthly Comparison',
                value: `${Math.abs(percentChange)}% ${diff > 0 ? 'Increase' : 'Decrease'}`,
                subtext: `Compared to last month`,
                icon: diff > 0 ? <TrendingUp size={24} /> : <TrendingDown size={24} />,
                colorClass: diff > 0 ? 'icon-red' : 'icon-green'
            });
        }

        // 3. Savings Rate (Income vs Expenses)
        const totalIncome = transactions.filter(t => t.type === 'income')
            .reduce((sum, t) => sum + t.amount, 0);
        const totalExpense = expenses.reduce((sum, t) => sum + Math.abs(t.amount), 0);

        if (totalIncome > 0) {
            const savingsRate = (((totalIncome - totalExpense) / totalIncome) * 100).toFixed(1);

            results.push({
                id: 'savings-rate',
                title: 'Savings Rate',
                value: `${savingsRate}%`,
                subtext: 'Of total income saved',
                icon: <Award size={24} />,
                colorClass: 'icon-blue'
            });
        }

        return results;
    }, [transactions]);

    return (
        <div className="card">
            <div className="chart-header">
                <h2>Smart Insights</h2>
            </div>

            <div className="insights-grid">
                {insights.length > 0 ? insights.map(insight => (
                    <div key={insight.id} className="insight-item">
                        <div className={`insight-icon ${insight.colorClass}`} style={{ backgroundColor: 'transparent' }}>
                            {insight.icon}
                        </div>
                        <div className="insight-content">
                            <h4>{insight.title}</h4>
                            <p>{insight.value}</p>
                            <div className="subtext">{insight.subtext}</div>
                        </div>
                    </div>
                )) : (
                    <div style={{ color: 'var(--text-tertiary)' }}>Not enough data to generate insights.</div>
                )}
            </div>
        </div>
    );
};
