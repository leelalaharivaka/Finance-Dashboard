import { SummaryCards } from '../components/dashboard/SummaryCards';
import { BalanceTrend } from '../components/dashboard/BalanceTrend';
import { SpendingBreakdown } from '../components/dashboard/SpendingBreakdown';

export const Dashboard = () => {
    return (
        <>
            <SummaryCards />
            <div className="charts-grid">
                <BalanceTrend />
                <SpendingBreakdown />
            </div>
        </>
    );
};
