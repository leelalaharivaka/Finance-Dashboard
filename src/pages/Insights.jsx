import { InsightsPanel } from '../components/dashboard/InsightsPanel';
import { SummaryCards } from '../components/dashboard/SummaryCards';

export const Insights = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <SummaryCards />
            <InsightsPanel />
        </div>
    );
};
