import { Bell, Folder, Moon, Search, Sun, Menu, History } from "lucide-react";

import { useTheme } from "../context/ThemeContext";


const Navbar = ({ onMenuToggle }) => {
    const {theme, setTheme} = useTheme();

    const changeTheme = () => {
        setTheme(theme === "dark" ? "light" : "dark");
    };
    const isDarkMode = theme === "dark";

    return(
    <header className={`flex items-center justify-between p-4 md:p-6 ${isDarkMode ? 'bg-gray-900' : 'bg-white'} border-b ${isDarkMode ? 'border-gray-800' : 'border-gray-200'}`}>
        <div className="flex items-center space-x-4">
            <button 
                onClick={onMenuToggle}
                className={`md:hidden p-2 rounded-lg ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}
            >
                <Menu className="w-5 h-5" />
            </button>
            
            <div className="hidden sm:block">
                <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Dashboards /</span>
                <span className={`text-sm ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}> Default</span>
            </div>
        </div>
        
        <div className="flex items-center space-x-2 md:space-x-4">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-gray-400" />
                <input
                    type="text"
                    placeholder="Search"
                    className={`pl-8 md:pl-10 pr-3 md:pr-4 py-2 w-32 sm:w-48 md:w-64 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
            </div>
            
            {/* Action buttons - responsive spacing */}
            <div className="flex items-center space-x-1 md:space-x-2">
                <button onClick={changeTheme} className={`p-2 rounded-full ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'} ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    {theme === "dark" ? <Moon className="w-4 h-4 md:w-5 md:h-5" /> : <Sun className="w-4 h-4 md:w-5 md:h-5" /> }
                </button>
                <button className={`p-2 rounded-full ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'} ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        <History className="w-4 h-4 md:w-5 md:h-5" />
                </button>
                <button className={`p-2 rounded-full ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'} ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    <Bell className="w-4 h-4 md:w-5 md:h-5" />
                </button>
                <button className={`hidden sm:block p-2 rounded-full ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'} ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    <Folder className="w-4 h-4 md:w-5 md:h-5" />
                </button>
            </div>
        </div>
    </header>
    )
};

export default Navbar;
