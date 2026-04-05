import { useMemo } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

export const SpendingBreakdown = () => {
    const { transactions, theme } = useFinance();

    const chartData = useMemo(() => {
        const expenses = transactions.filter(t => t.type === 'expense');
        const categoryTotals = {};

        expenses.forEach(t => {
            const amount = Math.abs(t.amount);
            if (categoryTotals[t.category]) {
                categoryTotals[t.category] += amount;
            } else {
                categoryTotals[t.category] = amount;
            }
        });

        // Sort by amount descending
        return Object.keys(categoryTotals)
            .map(key => ({ name: key, value: categoryTotals[key] }))
            .sort((a, b) => b.value - a.value);
    }, [transactions]);

    // Modern vibrant colors for the pie chart
    const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f43f5e', '#f59e0b', '#10b981', '#06b6d4', '#6366f1'];

    return (
        <div className="card">
            <div className="chart-header">
                <h2>Spending Breakdown</h2>
            </div>
            <div style={{ width: '100%', height: 300 }}>
                {chartData.length > 0 ? (
                    <ResponsiveContainer height="90%">
                        <PieChart>
                            <Pie
                                data={chartData}
                                innerRadius={60}
                                outerRadius={100}
                                paddingAngle={5}
                                dataKey="value"
                                stroke="none"
                            >
                                {chartData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip
                                formatter={(value) => `$${value}`}
                                contentStyle={{
                                    backgroundColor: theme === 'dark' ? '#1f2937' : '#ffffff',
                                    borderColor: theme === 'dark' ? '#374151' : '#e5e7eb',
                                    color: theme === 'dark' ? '#f9fafb' : '#111827',
                                    borderRadius: '0.5rem'
                                }}
                            />
                            <Legend verticalAlign="bottom" height={36} iconType="circle" />
                        </PieChart>
                    </ResponsiveContainer>
                ) : (
                    <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: 'var(--text-tertiary)' }}>
                        No expense data available
                    </div>
                )}
            </div>
        </div>
    );
};
