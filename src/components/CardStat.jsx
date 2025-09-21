import { TrendingDown, TrendingUp } from "lucide-react";
import { useTheme } from "../context/ThemeContext";



const CardStat = ({ title, value, change, isHighlighted }) => {
    const isPositive = parseFloat(change) >= 0;
    const { theme } = useTheme();
    const isDarkMode = theme === "dark";

    const finalCardClasses = isHighlighted
        ? 'bg-slate-200 text-slate-900'
        : `${isDarkMode ? 'bg-gray-800' :'bg-white'}`;

    const titleClasses = isHighlighted
        ? `${isDarkMode ? 'text-gray-200' : 'text-slate-900'}`
        : `${isDarkMode ? 'text-gray-400' :'text-gray-500'}`;


    const changePrefix = isPositive ? '+' : '';

    return (
        <div className={`p-6 rounded-2xl shadow-md group transition-all duration-300 ${finalCardClasses}`}>
            <p className={`text-sm font-medium  ${titleClasses}`}>{title}</p>
            <div className={`mt-4 flex items-end justify-between transition-all duration-300 group-hover:flex-row-reverse`}>
                <p className={`text-2xl font-bold ${isHighlighted ? 'text-slate-900' : `${isDarkMode ? 'text-white' : 'text-gray-900'}`}`}>{value}</p>
                <div className={`flex items-center text-sm font-semibold ${isHighlighted? 'text-black': 'text-gray'}`}>
                    <span>{changePrefix}{change}%</span>
                    {isPositive ? <TrendingUp className="w-5 h-5 ml-1" /> : <TrendingDown className="w-5 h-5 ml-1 rotate-y-180" />}
                </div>
            </div>
        </div>
    );
};

export default CardStat;
