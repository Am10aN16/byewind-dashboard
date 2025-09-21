import { Card } from "./Card";
import { useTheme } from "../context/ThemeContext";

const TopSellingProducts = () => {
    const { theme } = useTheme();
    const isDarkMode = theme === "dark";
    const products = [
        { name: 'ASOS Ridley High Waist', price: '$79.49', quantity: 82, amount: '$6,518.18' },
        { name: 'Marco Lightweight Shirt', price: '$128.50', quantity: 37, amount: '$4,754.50' },
        { name: 'Half Sleeve Shirt', price: '$39.99', quantity: 64, amount: '$2,559.36' },
        { name: 'Lightweight Jacket', price: '$20.00', quantity: 184, amount: '$3,680.00' },
        { name: 'Marco Shoes', price: '$79.49', quantity: 64, amount: '$1,965.81' },
    ];
    return (
        <Card className="lg:col-span-2">
            <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Top Selling Products</h3>
            
            {/* Desktop Table */}
            <div className="mt-4 hidden md:block overflow-x-auto">
                <table className="w-full text-sm text-left min-w-full">
                    <thead>
                        <tr className={`border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                            <th scope="col" className={`pb-3 pt-0 px-2 font-normal ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} text-left`}>Name</th>
                            <th scope="col" className={`pb-3 pt-0 px-2 font-normal ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} text-left`}>Price</th>
                            <th scope="col" className={`pb-3 pt-0 px-2 font-normal ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} text-left`}>Quantity</th>
                            <th scope="col" className={`pb-3 pt-0 px-2 font-normal ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} text-left`}>Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) => (
                            <tr key={product.name}>
                                <th scope="row" className={`py-3 px-2 font-medium ${isDarkMode ? 'text-white' : 'text-gray-800'} whitespace-nowrap`}>{product.name}</th>
                                <td className={`py-3 px-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>{product.price}</td>
                                <td className={`py-3 px-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>{product.quantity}</td>
                                <td className={`py-3 px-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>{product.amount}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile Cards */}
            <div className="mt-4 md:hidden space-y-3">
                {products.map((product) => (
                    <div key={product.name} className={`p-3 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
                        <div className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-2 text-sm`}>{product.name}</div>
                        <div className="grid grid-cols-3 gap-2 text-xs">
                            <div>
                                <div className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'} text-xs mb-1`}>Price</div>
                                <div className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'} font-medium`}>{product.price}</div>
                            </div>
                            <div>
                                <div className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'} text-xs mb-1`}>Quantity</div>
                                <div className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'} font-medium`}>{product.quantity}</div>
                            </div>
                            <div>
                                <div className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'} text-xs mb-1`}>Amount</div>
                                <div className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'} font-medium`}>{product.amount}</div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    );
};
export default TopSellingProducts;