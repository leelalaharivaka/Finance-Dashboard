import { useState, useMemo } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { Search, Filter, Plus, Edit2, Trash2 } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { TransactionModal } from './TransactionModal';

export const TransactionList = () => {
    const { transactions, role, deleteTransaction } = useFinance();

    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('all');
    const [sortOrder, setSortOrder] = useState('desc'); // date desc

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTx, setEditingTx] = useState(null);

    const filteredAndSorted = useMemo(() => {
        let result = [...transactions];

        // Search
        if (searchTerm) {
            const lower = searchTerm.toLowerCase();
            result = result.filter(t =>
                t.description.toLowerCase().includes(lower) ||
                t.category.toLowerCase().includes(lower)
            );
        }

        // Filter by type
        if (filterType !== 'all') {
            result = result.filter(t => t.type === filterType);
        }

        // Sort by date
        result.sort((a, b) => {
            const dA = new Date(a.date).getTime();
            const dB = new Date(b.date).getTime();
            return sortOrder === 'desc' ? dB - dA : dA - dB;
        });

        return result;
    }, [transactions, searchTerm, filterType, sortOrder]);

    const handleEdit = (tx) => {
        setEditingTx(tx);
        setIsModalOpen(true);
    };

    const handleAdd = () => {
        setEditingTx(null);
        setIsModalOpen(true);
    };

    const handleExportCSV = () => {
        const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
        const csvContent = [
            headers.join(','),
            ...filteredAndSorted.map(tx => [
                tx.date,
                `"${tx.description.replace(/"/g, '""')}"`,
                tx.category,
                tx.type,
                tx.amount
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', 'transactions.csv');
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
                <div className="header" style={{ marginBottom: '1.5rem' }}>
                    <h2>All Transactions</h2>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button className="btn" style={{ border: '1px solid var(--border-color)' }} onClick={handleExportCSV}>
                            Export CSV
                        </button>
                        {role === 'admin' && (
                            <button className="btn btn-primary" onClick={handleAdd}>
                                <Plus size={16} /> Add Transaction
                            </button>
                        )}
                    </div>
                </div>

                <div className="filters-bar" style={{ marginBottom: 0 }}>
                    <div className="input-group" style={{ flex: 1, minWidth: '200px' }}>
                        <Search className="input-icon" size={18} />
                        <input
                            type="text"
                            className="input has-icon"
                            placeholder="Search description or category..."
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            style={{ width: '100%' }}
                        />
                    </div>

                    <select
                        className="select"
                        value={filterType}
                        onChange={e => setFilterType(e.target.value)}
                    >
                        <option value="all">All Types</option>
                        <option value="income">Income</option>
                        <option value="expense">Expense</option>
                    </select>

                    <select
                        className="select"
                        value={sortOrder}
                        onChange={e => setSortOrder(e.target.value)}
                    >
                        <option value="desc">Newest First</option>
                        <option value="asc">Oldest First</option>
                    </select>
                </div>
            </div>

            <div className="table-container">
                {filteredAndSorted.length > 0 ? (
                    <table>
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Description</th>
                                <th>Category</th>
                                <th>Type</th>
                                <th>Amount</th>
                                {role === 'admin' && <th style={{ textAlign: 'right' }}>Actions</th>}
                            </tr>
                        </thead>
                        <tbody>
                            {filteredAndSorted.map(tx => (
                                <tr key={tx.id}>
                                    <td>{format(parseISO(tx.date), 'MMM dd, yyyy')}</td>
                                    <td style={{ fontWeight: 500 }}>{tx.description}</td>
                                    <td>{tx.category}</td>
                                    <td>
                                        <span className={`badge ${tx.type === 'income' ? 'badge-success' : 'badge-danger'}`}>
                                            {tx.type}
                                        </span>
                                    </td>
                                    <td style={{
                                        fontWeight: 600,
                                        color: tx.type === 'income' ? 'var(--success)' : 'inherit'
                                    }}>
                                        {tx.type === 'income' ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}
                                    </td>
                                    {role === 'admin' && (
                                        <td style={{ textAlign: 'right' }}>
                                            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                                <button className="btn-icon" onClick={() => handleEdit(tx)} title="Edit">
                                                    <Edit2 size={16} />
                                                </button>
                                                <button className="btn-icon" onClick={() => deleteTransaction(tx.id)} title="Delete" style={{ color: 'var(--danger)' }}>
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : (
                    <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-tertiary)' }}>
                        <p>No transactions found matching your criteria.</p>
                    </div>
                )}
            </div>

            <TransactionModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                transactionToEdit={editingTx}
            />
        </div>
    );
};
