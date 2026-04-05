import { useFinance } from '../../context/FinanceContext';
import { calculateSummary } from '../../data/mockData';
import { Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export const SummaryCards = () => {
    const { transactions } = useFinance();
    const { balance, income, expenses } = calculateSummary(transactions);

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(amount);
    };

    return (
        <div className="cards-grid">
            <div className="card summary-card">
                <div className="summary-info">
                    <h3>Total Balance</h3>
                    <div className="amount">{formatCurrency(balance)}</div>
                </div>
                <div className="summary-icon icon-blue">
                    <Wallet size={24} />
                </div>
            </div>

            <div className="card summary-card">
                <div className="summary-info">
                    <h3>Total Income</h3>
                    <div className="amount">{formatCurrency(income)}</div>
                </div>
                <div className="summary-icon icon-green">
                    <ArrowUpRight size={24} />
                </div>
            </div>

            <div className="card summary-card">
                <div className="summary-info">
                    <h3>Total Expenses</h3>
                    <div className="amount">{formatCurrency(expenses)}</div>
                </div>
                <div className="summary-icon icon-red">
                    <ArrowDownRight size={24} />
                </div>
            </div>
        </div>
    );
};
