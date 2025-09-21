import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { useTheme } from "../context/ThemeContext";

const data = [
    { name: "Direct", value: 300 },
    { name: "Affiliate", value: 135 },
    { name: "Sponsored", value: 154 },
    { name: "E-mail", value: 189 },
];

const COLORS = ["#60a5fa", "#34d399", "#fbbf24", "#f87171"];

const SalesDonutChart = () => {
    const { theme } = useTheme();
    const isDarkMode = theme === "dark";

    return (
        <div className={`${isDarkMode ? 'bg-gray-900' : 'bg-white'} shadow rounded-xl p-4 h-72`}>
            <h3 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Total Sales</h3>
        <ResponsiveContainer width="100%" height="100%">
            <PieChart>
                <Pie
                    data={data}
                    innerRadius={60}
                    outerRadius={90}
                    dataKey="value"
                    label
                >
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index]} />
                    ))}
                </Pie>
                <Tooltip />
            </PieChart>
        </ResponsiveContainer>
        </div>
    );
};

export default SalesDonutChart;
