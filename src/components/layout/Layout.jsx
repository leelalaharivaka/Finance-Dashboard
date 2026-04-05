import { useState, useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { useFinance } from '../../context/FinanceContext';

export const Layout = ({ children, activeTab, setActiveTab }) => {
    const { theme } = useFinance();

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    // Small helper to get page title
    const getPageTitle = () => {
        switch (activeTab) {
            case 'dashboard': return 'Overview';
            case 'transactions': return 'Transactions';
            case 'insights': return 'Insights';
            default: return 'Dashboard';
        }
    };

    const getPageDesc = () => {
        switch (activeTab) {
            case 'dashboard': return 'Your financial summary & performance.';
            case 'transactions': return 'Manage and view your transaction history.';
            case 'insights': return 'Data-driven insights into your spending.';
            default: return '';
        }
    };

    return (
        <div className="app-container">
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

            <main className="main-content">
                <header className="header">
                    <div className="header-title">
                        <h1>{getPageTitle()}</h1>
                        <p>{getPageDesc()}</p>
                    </div>
                </header>

                {/* Dashboard Content gets injected here based on activeTab state */}
                {children}
            </main>
        </div>
    );
};
