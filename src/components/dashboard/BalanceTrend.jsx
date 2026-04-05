import { useMemo } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format, parseISO, isAfter, subMonths } from 'date-fns';

export const BalanceTrend = () => {
    const { transactions, theme } = useFinance();

    // Process data for chart: group by month/day or simply show cumulative balance over time
    // For simplicity, let's group by date and show daily income/expense leading to balance
    const chartData = useMemo(() => {
        // Sort transactions by date ascending
        const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));

        // Group by date
        const grouped = {};
        let runningBalance = 0;

        sorted.forEach(t => {
            if (!grouped[t.date]) {
                grouped[t.date] = { date: t.date, income: 0, expense: 0, balance: runningBalance };
            }
            if (t.type === 'income') {
                grouped[t.date].income += t.amount;
                runningBalance += t.amount;
            } else {
                grouped[t.date].expense += Math.abs(t.amount);
                runningBalance -= Math.abs(t.amount);
            }
            grouped[t.date].balance = runningBalance;
        });

        return Object.values(grouped).map(d => ({
            ...d,
            displayDate: format(parseISO(d.date), 'MMM dd')
        }));

    }, [transactions]);

    const textColor = theme === 'dark' ? '#9ca3af' : '#4b5563';
    const gridColor = theme === 'dark' ? '#374151' : '#e5e7eb';

    return (
        <div className="card">
            <div className="chart-header">
                <h2>Balance Trend</h2>
            </div>
            <div style={{ width: '100%', height: 350 }}>
                <ResponsiveContainer>
                    <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                        <XAxis dataKey="displayDate" stroke={textColor} fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke={textColor} fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: theme === 'dark' ? '#1f2937' : '#ffffff',
                                borderColor: theme === 'dark' ? '#374151' : '#e5e7eb',
                                color: theme === 'dark' ? '#f9fafb' : '#111827',
                                borderRadius: '0.5rem'
                            }}
                        />
                        <Area type="monotone" dataKey="balance" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorBalance)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};
