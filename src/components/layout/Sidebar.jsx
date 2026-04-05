import { useFinance } from '../../context/FinanceContext';
import { LayoutDashboard, Receipt, PieChart, Settings, Moon, Sun, User, ShieldCheck } from 'lucide-react';

export const Sidebar = ({ activeTab, setActiveTab }) => {
    const { role, toggleRole, theme, toggleTheme } = useFinance();

    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
        { id: 'transactions', label: 'Transactions', icon: <Receipt size={20} /> },
        { id: 'insights', label: 'Insights', icon: <PieChart size={20} /> },
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <div className="icon-blue" style={{ width: 32, height: 32, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    $
                </div>
                FinDash
            </div>

            <nav className="nav-links">
                {navItems.map(item => (
                    <div
                        key={item.id}
                        className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                        onClick={() => setActiveTab(item.id)}
                    >
                        {item.icon}
                        <span>{item.label}</span>
                    </div>
                ))}
            </nav>

            <div className="sidebar-footer">
                <div className="role-toggle">
                    {role === 'admin' ? <ShieldCheck size={16} className="icon-red" /> : <User size={16} className="icon-blue" />}
                    <span style={{ flex: 1 }}>{role === 'admin' ? 'Admin Mode' : 'Viewer Mode'}</span>
                    <div className={`toggle-switch ${role === 'admin' ? 'admin' : ''}`} onClick={toggleRole}>
                        <div className="toggle-knob"></div>
                    </div>
                </div>

                <div className="nav-item" onClick={toggleTheme} style={{ marginTop: '0.5rem' }}>
                    {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                    <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
                </div>
            </div>
        </aside>
    );
};
