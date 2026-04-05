import { useState, useEffect } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { categories } from '../../data/mockData';

export const TransactionModal = ({ isOpen, onClose, transactionToEdit = null }) => {
    const { addTransaction, updateTransaction } = useFinance();

    const [formData, setFormData] = useState({
        date: new Date().toISOString().split('T')[0],
        amount: '',
        category: categories[0],
        type: 'expense',
        description: ''
    });

    useEffect(() => {
        if (transactionToEdit) {
            setFormData({
                ...transactionToEdit,
                amount: Math.abs(transactionToEdit.amount).toString()
            });
        } else {
            setFormData({
                date: new Date().toISOString().split('T')[0],
                amount: '',
                category: categories[0],
                type: 'expense',
                description: ''
            });
        }
    }, [transactionToEdit, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        const amountVal = parseFloat(formData.amount);
        if (isNaN(amountVal) || amountVal <= 0) return;

        const finalAmount = formData.type === 'expense' ? -Math.abs(amountVal) : Math.abs(amountVal);

        const submitData = {
            ...formData,
            amount: finalAmount
        };

        if (transactionToEdit) {
            updateTransaction(transactionToEdit.id, submitData);
        } else {
            addTransaction(submitData);
        }
        onClose();
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>{transactionToEdit ? 'Edit Transaction' : 'Add Transaction'}</h2>
                    <button className="btn-icon" onClick={onClose}>&times;</button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Type</label>
                        <select
                            className="form-select"
                            value={formData.type}
                            onChange={e => setFormData({ ...formData, type: e.target.value })}
                        >
                            <option value="expense">Expense</option>
                            <option value="income">Income</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Amount</label>
                        <input
                            type="number"
                            step="0.01"
                            required
                            className="form-input"
                            value={formData.amount}
                            onChange={e => setFormData({ ...formData, amount: e.target.value })}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Category</label>
                        <select
                            className="form-select"
                            value={formData.category}
                            onChange={e => setFormData({ ...formData, category: e.target.value })}
                        >
                            {categories.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Date</label>
                        <input
                            type="date"
                            required
                            className="form-input"
                            value={formData.date}
                            onChange={e => setFormData({ ...formData, date: e.target.value })}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Description</label>
                        <input
                            type="text"
                            required
                            className="form-input"
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>

                    <div className="modal-footer">
                        <button type="button" className="btn" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn btn-primary">{transactionToEdit ? 'Save Changes' : 'Add'}</button>
                    </div>
                </form>
            </div>
        </div>
    );
};
