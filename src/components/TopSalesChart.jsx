import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { Card } from "./Card";
import { useTheme } from "../context/ThemeContext";

const TotalSalesChart = () => {
    const { theme } = useTheme();
    const isDarkMode = theme === "dark";
    const salesData = [
        { name: 'Direct', value: 300.56, displayValue: '$300.56' },
        { name: 'Affiliate', value: 135.18, displayValue: '$135.18' },
        { name: 'Sponsored', value: 154.02, displayValue: '$154.02' },
        { name: 'E-mail', value: 48.96, displayValue: '$48.96' },
    ];

    const COLORS = ['#95A4FC', `${isDarkMode ? '#C6C7F8' : '#1C1C1C'}`, '#BAEDBD', '#B1E3FF'];
    const gridColor = isDarkMode ? "#4A5568" : "#E2E8F0";

    return (
        <Card>
            <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Total Sales</h3>
            <div className="relative mt-4 mb-2 mx-auto w-32 h-32 md:w-44 md:h-44">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={salesData}
                            cx="50%"
                            cy="50%"
                            innerRadius={45}
                            outerRadius={60}
                            paddingAngle={5}
                            dataKey="value"
                            cornerRadius={10}
                            stroke="none"
                            isAnimationActive={true}
                            hovered={true}
                        >
                            {salesData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip 
                            contentStyle={{
                                backgroundColor: isDarkMode ? '#1F2937' : '#FFFFFF',
                                borderColor: isDarkMode ? '#374151' : '#E5E7EB',
                                borderRadius: '0.5rem'
                            }}
                            cursor={{ stroke: gridColor, strokeWidth: 1 }}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="w-full space-y-2">
                {salesData.map((item, index) => (
                        <div key={item.name} className="flex items-center justify-between text-sm">
                            <div className="flex items-center">
                                <span className={`w-2.5 h-2.5 rounded-full mr-3`} style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                                <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>{item.name}</span>
                            </div>
                            <span className={`font-semibold ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>{item.displayValue}</span>
                        </div>
                ))}
            </div>
        </Card>
    );
};
export default TotalSalesChart;