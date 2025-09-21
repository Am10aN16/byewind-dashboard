import { World_Map_Light, World_Map_Dark } from "../assets";
import { Card } from "./Card";
import { useTheme } from "../context/ThemeContext";

const RevenueByLocation = () => {
    const { theme } = useTheme();
    const isDarkMode = theme === "dark";
    const locations = [
        { name: 'New York', value: '72K', percentage: 72 },
        { name: 'San Francisco', value: '39K', percentage: 39 },
        { name: 'Sydney', value: '25K', percentage: 25 },
        { name: 'Singapore', value: '61K', percentage: 61 },
    ];
    return (
        <Card>
            <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Revenue by Location</h3>
            <div className={`my-4 h-24 md:h-32 ${isDarkMode ? 'bg-gray-700' : 'bg-[#F7F9FB]'} rounded-lg flex items-center justify-center`}>
                <img src={isDarkMode ? World_Map_Dark : World_Map_Light} alt="Map Placeholder" className="object-fill h-full w-full rounded-lg" />
            </div>
            <div>
                {locations.map(loc => (
                    <div key={loc.name} className="flex flex-col mb-4">
                    <div key={loc.name} className="flex items-center justify-between mb-3 text-sm">
                        <span className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>{loc.name}</span>
                        <div className="flex items-center">
                            <span className={`w-10 ${isDarkMode ? 'text-gray-200' : 'text-gray-800'} font-medium`}>{loc.value}</span>
                        </div>
                    </div>
                            <div className={`${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-1.5`}>
                            <div className="bg-[#A8C5DA] h-1.5 rounded-full" style={{ width: `${loc.percentage}%` }}></div>
                            </div>
                    </div>
                ))}
            </div>
        </Card>
    );
};
export default RevenueByLocation;