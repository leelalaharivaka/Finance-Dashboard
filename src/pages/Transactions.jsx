import { TransactionList } from '../components/transactions/TransactionList';

export const Transactions = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <TransactionList />
        </div>
    );
};
