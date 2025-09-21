import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card } from "./Card";
import { useTheme } from "../context/ThemeContext";

const ProjectionsChart = () => {
    const { theme } = useTheme();
    const isDarkMode = theme === "dark";
    const data = [
        { name: 'Jan', actual: 16, projection: 20 },
        { name: 'Feb', actual: 20, projection: 24 },
        { name: 'Mar', actual: 17, projection: 21 },
        { name: 'Apr', actual: 22, projection: 28 },
        { name: 'May', actual: 14, projection: 18 },
        { name: 'Jun', actual: 20, projection: 25 },
    ];
    const chartData = data.map(item => ({
        ...item,
        projectionRemainder: item.projection > item.actual ? item.projection - item.actual : 0,
    }));

    const tickColor = isDarkMode ? '#A0AEC0' : '#718096';
    const gridColor = isDarkMode ? "#374151" : "#E5E7EB";

    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload;
            return (
                <div className={`p-2 px-3 rounded-lg shadow-lg ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-white text-black border'}`}>
                    <p className="font-semibold mb-1">{data.name}</p>
                    <p className="text-sm">{`Actual: ${data.actual}M`}</p>
                    <p className="text-sm">{`Projection: ${data.projection}M`}</p>
                </div>
            );
        }
        return null;
    };

    return (
        <Card>
            <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Projections vs Actuals</h3>
            <div className="h-40 md:h-48 mt-4">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 0, left: -20, bottom: 5 }} barGap={10}>
                        <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                        <XAxis dataKey="name" tick={{ fill: tickColor, fontSize: 12 }} tickLine={false} axisLine={false} />
                        <YAxis
                            tick={{ fill: tickColor, fontSize: 12 }}
                            tickLine={false}
                            axisLine={false}
                            domain={[0, 30]}
                            ticks={[0, 10, 20, 30]}
                            tickFormatter={(value) => value === 0 ? '0' : `${value}M`}
                        />
                        <Tooltip content={<CustomTooltip />} cursor={{ fill: isDarkMode ? 'rgba(107, 114, 128, 0.1)' : 'rgba(229, 231, 235, 0.4)' }} />
                        <Bar dataKey="actual" stackId="a" fill={isDarkMode ? "#A5B4FC" : "#A8C5DA"} barSize={25} />
                        <Bar dataKey="projectionRemainder" stackId="a" fill={isDarkMode ? "#4A5568" : "#E2E8F0"} barSize={25} radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
};
export default ProjectionsChart;