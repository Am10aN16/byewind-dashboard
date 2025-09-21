import { Home, ShoppingCart, Users, FileText, Monitor, Briefcase, Mail, MessageSquare, Star, User, Settings, ChevronDown, ChevronRight, X } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const Sidebar = ({ onClose, setCurrentPage }) => {
    const { theme } = useTheme();
    const isDarkMode = theme === "dark";
    const [openItems, setOpenItems] = useState(['User Profile']);

    const toggleItem = (itemName) => {
        setOpenItems(prev =>
            prev.includes(itemName)
                ? prev.filter(item => item !== itemName)
                : [...prev, itemName]
        );
    };

    const favorites = [
        { name: 'Overview', active: true },
        { name: 'Projects' },
    ];

    const dashboards = [
        { name: 'Default', icon: Monitor, active: true },
        { name: 'eCommerce', icon: ShoppingCart },
        { name: 'Projects', icon: Briefcase },
        { name: 'Online Courses', icon: FileText },
    ];

    const pages = [
        {
            name: 'User Profile',
            icon: User,
            subItems: [
                { name: 'Overview' },
                { name: 'Projects' },
                { name: 'Campaigns' },
                { name: 'Documents' },
                { name: 'Followers' },
            ]
        },
        { name: 'Account', icon: Users },
        { name: 'Corporate', icon: Briefcase },
        { name: 'Blog', icon: MessageSquare },
        { name: 'Social', icon: Star },
    ];

    const NavItem = ({ item, isSubItem = false }) => {
        const isOpen = openItems.includes(item.name);
        const hasSubItems = item.subItems && item.subItems.length > 0;

        const activeClasses = isDarkMode
            ? 'bg-gray-700 text-white'
            : 'bg-gray-200 text-black font-semibold';

        return (
            <li>
                <a
                    href="#"
                    onClick={(e) => {
                        e.preventDefault();
                        if (hasSubItems) {
                            toggleItem(item.name);
                        } else {
                            setCurrentPage(item.name)
                        }
                    }}
                    className={`flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 relative ${item.active
                            ? activeClasses
                            : `${isDarkMode ? 'text-gray-400 hover:bg-gray-700/50' : 'text-gray-600 hover:bg-gray-100'}`
                        } ${isSubItem ? 'pl-12' : ''}`}
                >
                    {item.active && !isSubItem && <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-1 bg-indigo-500 rounded-r-full"></span>}
                    {item.icon && <item.icon className="w-5 h-5 mr-3" />}
                    <span className="flex-1">{item.name}</span>
                    {hasSubItems && (
                        isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />
                    )}
                </a>
                {hasSubItems && isOpen && (
                    <ul className="mt-1 space-y-1">
                        {item.subItems.map(subItem => (
                            <NavItem key={subItem.name} item={subItem} isSubItem={true} />
                        ))}
                    </ul>
                )}
            </li>
        );
    };

    return (
        <aside className={`w-64 md:w-64 flex-shrink-0 ${isDarkMode ? 'bg-gray-900' : 'bg-white'} border-r ${isDarkMode ? 'border-gray-800' : 'border-gray-200'} flex flex-col h-full`}>
            <div className={`h-16 flex items-center justify-between px-4 border-b ${isDarkMode ? 'border-gray-800' : 'border-gray-200'}`}>
                <div className="flex items-center">
                    <img src="https://placehold.co/32x32/6366f1/ffffff?text=B" alt="Logo" className="rounded-full" />
                    <h1 className={`ml-3 text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>ByeWind</h1>
                </div>
                {/* Mobile close button */}
                <button 
                    onClick={onClose}
                    className={`md:hidden p-1 rounded-lg ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}
                >
                    <X className="w-5 h-5" />
                </button>
            </div>
            <nav className="flex-1 overflow-y-auto py-4 px-2 no-scrollbar">
                <div className="mb-6">
                    <div className="px-4 mb-2 flex items-center text-sm">
                        <a href="#" className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-800'} border-b-2 border-transparent`}>Favorites</a>
                        <a href="#" className={`ml-4 font-semibold ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} border-b-2 border-transparent`}>Recently</a>
                    </div>
                    <ul>
                        {favorites.map(fav => (
                            <li key={fav.name}>
                                <a href="#" className={`flex items-center px-4 py-2 text-sm font-medium rounded-md ${fav.active ? (isDarkMode ? 'text-white' : 'text-gray-900') : (isDarkMode ? 'text-gray-400' : 'text-gray-600')}`}>
                                    <span className={`w-1.5 h-1.5 rounded-full mr-3 ${fav.active ? (isDarkMode ? 'bg-gray-300' : 'bg-gray-800') : (isDarkMode ? 'bg-gray-600' : 'bg-gray-400')}`}></span>
                                    <span>{fav.name}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="mb-6">
                    <h3 className={`px-4 mb-2 text-xs font-semibold tracking-wider ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} uppercase`}>Dashboards</h3>
                    <ul>
                        {dashboards.map(item => (
                            <NavItem key={item.name} item={item} />
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 className={`px-4 mb-2 text-xs font-semibold tracking-wider ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} uppercase`}>Pages</h3>
                    <ul>
                        {pages.map(item => (
                            <NavItem key={item.name} item={item} />
                        ))}
                    </ul>
                </div>
            </nav>
        </aside>
    );
};

export default Sidebar;
