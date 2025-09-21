import { ArrowUp, BarChart2, ShoppingCart, Users } from "lucide-react";
import CardStat from "../components/CardStat";
import RevenueChart from "../components/RevenueChart";
import ProjectionsChart from "../components/ProjectionsChart";
import RevenueByLocation from "../components/RevenueMap";
import TopSellingProducts from "../components/TopProductsTable";
import TotalSalesChart from "../components/TopSalesChart";
import { useTheme } from "../context/ThemeContext";

const Dashboard = () => {
  const { theme } = useTheme();
  const isDarkMode = theme === "dark";

  return (
    <main className="flex-1 p-6 overflow-y-auto no-scrollbar">
        <h2 className={`text-2xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>eCommerce</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <CardStat title="Customers" value="3,781" change="11.01" isHighlighted={true} />
                <CardStat title="Orders" value="1,219" change="-0.03" isHighlighted={false} />
                <CardStat title="Revenue" value="$695" change="15.03" isHighlighted={false} />
                <CardStat title="Growth" value="30.1%" change="6.08" isHighlighted={true} />
            </div>

            <div className="flex flex-col">
                <ProjectionsChart />
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
            <RevenueChart />
            <div className="flex flex-col gap-6">

                <RevenueByLocation />
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
            <TopSellingProducts />
            <TotalSalesChart />
        </div>
    </main>
  );
};

export default Dashboard;