import {
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area,
} from "recharts";
import { Card } from "./Card";
import { useTheme } from "../context/ThemeContext";

const RevenueChart = () => {
    const { theme } = useTheme();
    const isDarkMode = theme === "dark";
    const data = [
        { name: 'Jan', current: 8, previous: 12 },
        { name: 'Feb', current: 18, previous: 10 },
        { name: 'Mar', current: 12, previous: 11 },
        { name: 'Apr', current: 10, previous: 15 },
        { name: 'May', current: 15, previous: 19 },
        { name: 'Jun', current: 22, previous: 20 },
    ];
    const tickColor = isDarkMode ? '#A0AEC0' : '#718096';
    const gridColor = isDarkMode ? "#374151" : "#E5E7EB";

    return (
        <Card className="lg:col-span-2">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-2 sm:mb-0 sm:mr-4`}>Revenue</h3>
                <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 text-sm">
                    <div className="flex items-center">
                        <span className="w-2.5 h-2.5 bg-indigo-400 rounded-full mr-2"></span>
                        <span className={isDarkMode ? 'text-gray-400' : 'text-gray-500'}>Current Week: </span>
                        <span className={`ml-1 font-semibold ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>$58,211</span>
                    </div>
                    <div className="flex items-center">
                        <span className="w-2.5 h-2.5 bg-gray-500 rounded-full mr-2"></span>
                        <span className={isDarkMode ? 'text-gray-400' : 'text-gray-500'}>Previous Week: </span>
                        <span className={`ml-1 font-semibold ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>$68,768</span>
                    </div>
                </div>
            </div>
            <div className="h-48 md:h-64 mt-4">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 5, right: 10, left: -25, bottom: 5 }}>
                        <defs>
                            <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={isDarkMode ? "#a78bfa" : "#6366f1"} stopOpacity={0.4} />
                                <stop offset="95%" stopColor={isDarkMode ? "#a78bfa" : "#6366f1"} stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid stroke={gridColor} vertical={false} />
                        <XAxis dataKey="name" tick={{ fill: tickColor, fontSize: 12 }} tickLine={false} axisLine={false} />
                        <YAxis
                            tick={{ fill: tickColor, fontSize: 12 }}
                            tickLine={false}
                            axisLine={false}
                            domain={[0, 30]}
                            ticks={[0, 10, 20, 30]}
                            tickFormatter={(value) => value === 0 ? '0' : `${value}M`}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: isDarkMode ? '#1F2937' : '#FFFFFF',
                                borderColor: isDarkMode ? '#374151' : '#E5E7EB',
                                borderRadius: '0.5rem'
                            }}
                            cursor={{ stroke: gridColor, strokeWidth: 1 }}
                        />
                        <Area
                            type="monotone"
                            dataKey="previous"
                            stroke={isDarkMode ? "#6B7280" : "#9CA3AF"}
                            strokeDasharray="3 5"
                            fill="transparent"
                            strokeWidth={2.5}
                            dot={false}
                        />
                        <Area
                            type="monotone"
                            dataKey="current"
                            stroke={isDarkMode ? "#a78bfa" : "#6366f1"}
                            fill="url(#colorCurrent)"
                            strokeWidth={2.5}
                            dot={false}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
};
export default RevenueChart;
