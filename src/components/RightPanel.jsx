import { User, Bug, Radio } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const RightSidebar = () => {
    const { theme } = useTheme();
    const isDarkMode = theme === "dark";
    const notifications = [
        { text: "You have a bug that needs...", time: "Just now", icon: Bug },
        { text: "New user registered", time: "59 minutes ago", icon: User },
        { text: "You have a bug that needs...", time: "12 hours ago", icon: Bug },
        { text: "Andi Lane subscribed to you", time: "Today, 11:59 AM", icon: Radio },
    ];

    const activities = [
        { text: "You have a bug that needs...", time: "Just now", avatar: 'https://placehold.co/32x32/c7d2fe/4338ca?text=B' },
        { text: "Released a new version", time: "59 minutes ago", avatar: 'https://placehold.co/32x32/fecaca/991b1b?text=R' },
        { text: "Submitted a bug", time: "12 hours ago", avatar: 'https://placehold.co/32x32/a7f3d0/065f46?text=S' },
        { text: "Modified A data in Page X", time: "Today, 11:59 AM", avatar: 'https://placehold.co/32x32/fde68a/854d0e?text=M' },
        { text: "Deleted a page in Project X", time: "Feb 2, 2023", avatar: 'https://placehold.co/32x32/e0e7ff/3730a3?text=D' },
    ];

    const contacts = [
        { name: 'Natali Craig', avatar: 'https://i.pravatar.cc/32?u=natali' },
        { name: 'Drew Cano', avatar: 'https://i.pravatar.cc/32?u=drew' },
        { name: 'Orlando Diggs', avatar: 'https://i.pravatar.cc/32?u=orlando' },
        { name: 'Andi Lane', avatar: 'https://i.pravatar.cc/32?u=andi' },
        { name: 'Kate Morrison', avatar: 'https://i.pravatar.cc/32?u=kate' },
        { name: 'Koray Okumus', avatar: 'https://i.pravatar.cc/32?u=koray' },
    ];

    return (
        <aside className={`w-80 flex-shrink-0 ${isDarkMode ? 'bg-gray-900' : 'bg-white'} border-l ${isDarkMode ? 'border-gray-800' : 'border-gray-200'} p-4 md:p-6 hidden xl:block overflow-y-auto no-scrollbar`}>
            <div className="mb-8">
                <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-4`}>Notifications</h3>
                <div className="space-y-4">
                    {notifications.map((item, index) => (
                        <div key={index} className="flex items-start">
                            <div className={`flex-shrink-0 w-8 h-8 rounded-full ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'} flex items-center justify-center`}>
                                <item.icon className={`w-5 h-5 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`} />
                            </div>
                            <div className="ml-3 flex-1">
                                <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} truncate`}>{item.text}</p>
                                <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{item.time}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mb-8">
                <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-4`}>Activities</h3>
                <div className="relative">
                    <div className={`absolute left-4 top-0 h-full w-0.5 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`}></div>
                    <div className="space-y-6">
                        {activities.map((item, index) => (
                            <div key={index} className="flex items-start relative">
                                <img className={`w-8 h-8 rounded-full ring-4 ${isDarkMode ? 'ring-gray-900' : 'ring-white'} z-10`} src={item.avatar} alt="" />
                                <div className="ml-4 flex-1">
                                    <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{item.text}</p>
                                    <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{item.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div>
                <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-4`}>Contacts</h3>
                <div className="space-y-4">
                    {contacts.map((item, index) => (
                        <div key={index} className="flex items-center">
                            <img className="w-8 h-8 rounded-full" src={item.avatar} alt={item.name} />
                            <div className="ml-3 flex-1">
                                <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>{item.name}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </aside>
    );
};

export default RightSidebar;