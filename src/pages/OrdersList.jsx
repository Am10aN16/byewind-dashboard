import { ArrowUpDown, Calendar, ChevronLeft, ChevronRightIcon, Copy, ListFilter, MoreHorizontal, Plus, Search } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useState } from "react";

const OrdersPage = () => {
    const { theme } = useTheme();
    const isDarkMode = theme === "dark";
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;
    const orders = [
        { id: '#CMR801', user: 'Natali Craig', avatar: 'https://i.pravatar.cc/32?u=natali', project: 'Landing Page', address: 'Meadow Lane Oakland', date: 'Just now', status: 'In Progress' },
        { id: '#CMR802', user: 'Kate Morrison', avatar: 'https://i.pravatar.cc/32?u=kate', project: 'CRM Admin pages', address: 'Larry San Francisco', date: 'A minute ago', status: 'Complete' },
        { id: '#CMR803', user: 'Drew Cano', avatar: 'https://i.pravatar.cc/32?u=drew', project: 'Client Project', address: 'Bagwell Avenue Ocala', date: '1 hour ago', status: 'Pending' },
        { id: '#CMR804', user: 'Orlando Diggs', avatar: 'https://i.pravatar.cc/32?u=orlando', project: 'Admin Dashboard', address: 'Washburn Baton Rouge', date: 'Yesterday', status: 'Approved' },
        { id: '#CMR805', user: 'Andi Lane', avatar: 'https://i.pravatar.cc/32?u=andi', project: 'App Landing Page', address: 'Nest Lane Olivette', date: 'Feb 2, 2023', status: 'Rejected' },
        { id: '#CMR801', user: 'Natali Craig', avatar: 'https://i.pravatar.cc/32?u=natali2', project: 'Landing Page', address: 'Meadow Lane Oakland', date: 'Just now', status: 'In Progress' },
        { id: '#CMR802', user: 'Kate Morrison', avatar: 'https://i.pravatar.cc/32?u=kate2', project: 'CRM Admin pages', address: 'Larry San Francisco', date: 'A minute ago', status: 'Complete' },
        { id: '#CMR803', user: 'Drew Cano', avatar: 'https://i.pravatar.cc/32?u=drew2', project: 'Client Project', address: 'Bagwell Avenue Ocala', date: '1 hour ago', status: 'Pending' },
    ];

    const totalPages = Math.ceil(orders.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentOrders = orders.slice(startIndex, endIndex);

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    const getStatusChip = (status) => {
        switch (status) {
            case 'In Progress': return <span className="flex items-center text-xs text-[#8A8CD9] sm:text-sm"><span className="w-2 h-2 mr-1 sm:mr-2 rounded-full bg-[#95A4FC]"></span><span className="hidden sm:inline">In Progress</span><span className="sm:hidden">In Prog</span></span>;
            case 'Complete': return <span className="flex items-center text-xs text-[#4AA785] sm:text-sm"><span className="w-2 h-2 mr-1 sm:mr-2 rounded-full bg-[#A1E3CB]"></span><span className="hidden sm:inline">Complete</span><span className="sm:hidden">Done</span></span>;
            case 'Pending': return <span className="flex items-center text-xs text-[#59A8D4] sm:text-sm"><span className="w-2 h-2 mr-1 sm:mr-2 rounded-full bg-[#B1E3FF]"></span><span className="hidden sm:inline">Pending</span><span className="sm:hidden">Pending</span></span>;
            case 'Approved': return <span className="flex items-center text-[#FFC555] text-xs sm:text-sm"><span className="w-2 h-2 mr-1 sm:mr-2 rounded-full bg-[#FFE999]"></span><span className="hidden sm:inline">Approved</span><span className="sm:hidden">Approved</span></span>;
            case 'Rejected': return <span className="flex items-center text-gray-500 text-xs sm:text-sm"><span className="w-2 h-2 mr-1 sm:mr-2 rounded-full bg-gray-600"></span><span className="hidden sm:inline">Rejected</span><span className="sm:hidden">Rejected</span></span>;
            default: return status;
        }
    };

    return (
        <main className={`flex-1 p-4 md:p-6 overflow-y-auto ${isDarkMode ? 'bg-gray-900' : 'bg-gray-100'}`}>
            <h2 className={`text-xl md:text-2xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Order List</h2>

            <div className={`mt-4 md:mt-6 ${isDarkMode ? 'bg-gray-800' : 'bg-white'} p-4 md:p-6 rounded-2xl shadow-sm`}>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 space-y-3 sm:space-y-0">
                    <div className="flex items-center space-x-1 sm:space-x-2">
                        <button className={`p-2 rounded-md ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            <Plus size={16} className="sm:w-5 sm:h-5" />
                        </button>
                        <button className={`p-2 rounded-md ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            <ListFilter size={16} className="sm:w-5 sm:h-5" />
                        </button>
                        <button className={`p-2 rounded-md ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            <ArrowUpDown size={16} className="sm:w-5 sm:h-5" />
                        </button>
                    </div>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                        <input 
                            type="text" 
                            placeholder="Search" 
                            className={`pl-8 sm:pl-10 pr-3 sm:pr-4 py-2 w-full sm:w-48 md:w-64 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg text-sm focus:outline-none`} 
                        />
                    </div>
                </div>

                <div className="hidden md:block overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className={`text-xs ${isDarkMode ? 'bg-gray-700 text-gray-400' : 'bg-gray-50 text-gray-700'} uppercase`}>
                            <tr>
                                <th scope="col" className="p-4">
                                    <input type="checkbox" className={`w-4 h-4 accent-[#C6C7F8] ${isDarkMode ? 'bg-gray-700 border-gray-600 focus:ring-[#C6C7F8]' : 'bg-gray-100 border-gray-300 focus:ring-[#C6C7F8]'} rounded dark:ring-offset-gray-800 focus:ring-2`} />
                                </th>
                                <th scope="col" className="px-6 py-3">Order ID</th>
                                <th scope="col" className="px-6 py-3">User</th>
                                <th scope="col" className="px-6 py-3">Project</th>
                                <th scope="col" className="px-6 py-3">Address</th>
                                <th scope="col" className="px-6 py-3">Date</th>
                                <th scope="col" className="px-6 py-3">Status</th>
                                <th scope="col" className="px-6 py-3"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentOrders.map((order, index) => (
                                <tr key={index} className={`${isDarkMode ? 'bg-gray-800 border-gray-700 hover:bg-gray-600' : 'bg-white border-gray-200 hover:bg-gray-50'} border-b`}>
                                    <td className="w-4 p-4">
                                        <input type="checkbox" className={`w-4 h-4 accent-[#C6C7F8] ${isDarkMode ? 'bg-gray-700 border-gray-600 ' : 'bg-gray-100 border-gray-300'} focus:ring-transparent rounded focus:ring-2`} />
                                    </td>
                                    <th scope="row" className={`px-6 py-4 font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'} whitespace-nowrap`}>{order.id}</th>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            <img src={order.avatar} alt={order.user} className="w-8 h-8 rounded-full mr-3" />
                                            {order.user}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">{order.project}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            <span className="truncate max-w-32">{order.address}</span>
                                            <Copy size={14} className="ml-2 text-gray-400 cursor-pointer flex-shrink-0" />
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 flex"><Calendar className="mr-2 h-5 w-5" />{order.date}</td>
                                    <td className="px-6 py-4">{getStatusChip(order.status)}</td>
                                    <td className="px-6 py-4">
                                        <MoreHorizontal size={20} className="cursor-pointer" />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="md:hidden space-y-3">
                    {currentOrders.map((order, index) => (
                        <div key={index} className={`p-4 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'} border ${isDarkMode ? 'border-gray-600' : 'border-gray-200'}`}>
                            <div className="flex items-start justify-between mb-3">
                                <div className="flex items-center">
                                    <input type="checkbox" className={`w-4 h-4 accent-[#C6C7F8] ${isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-100 border-gray-300'} rounded focus:ring-[#C6C7F8] mr-3`} />
                                    <div>
                                        <div className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{order.id}</div>
                                        <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{order.date}</div>
                                    </div>
                                </div>
                                <MoreHorizontal size={20} className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'} cursor-pointer`} />
                            </div>
                            
                            <div className="flex items-center mb-3">
                                <img src={order.avatar} alt={order.user} className="w-8 h-8 rounded-full mr-3" />
                                <div>
                                    <div className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{order.user}</div>
                                    <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{order.project}</div>
                                </div>
                            </div>
                            
                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} truncate max-w-32`}>{order.address}</span>
                                    <Copy size={14} className="ml-2 text-gray-400 cursor-pointer flex-shrink-0" />
                                </div>
                                {getStatusChip(order.status)}
                            </div>
                        </div>
                    ))}
                </div>

                <nav className="flex flex-col sm:flex-row sm:items-center sm:justify-between pt-4 space-y-3 sm:space-y-0" aria-label="Table navigation">
                    <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        Showing <span className="font-medium">{startIndex + 1}</span> to <span className="font-medium">{Math.min(endIndex, orders.length)}</span> of <span className="font-medium">{orders.length}</span> results
                    </div>
                    
                    <div className="flex items-center justify-center sm:justify-end">
                        <div className="md:hidden flex items-center space-x-2">
                            <button 
                                onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                                disabled={currentPage === 1}
                                className={`p-2 rounded-lg ${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : ''} ${isDarkMode ? 'bg-gray-700 text-gray-400 hover:bg-gray-600' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                            >
                                <ChevronLeft size={16} />
                            </button>
                            
                            <span className={`px-3 py-2 text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                                {currentPage} of {totalPages}
                            </span>
                            
                            <button 
                                onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                                disabled={currentPage === totalPages}
                                className={`p-2 rounded-lg ${currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : ''} ${isDarkMode ? 'bg-gray-700 text-gray-400 hover:bg-gray-600' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                            >
                                <ChevronRightIcon size={16} />
                            </button>
                        </div>

                        <div className="hidden md:flex items-center -space-x-px">
                            <button 
                                onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                                disabled={currentPage === 1}
                                className={`px-3 py-2 ml-0 leading-tight ${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : ''} ${isDarkMode ? 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white' : 'bg-white text-gray-500 hover:bg-gray-100 hover:text-gray-700'} rounded-l-lg`}
                            >
                                <ChevronLeft size={16} />
                            </button>
                            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                let pageNum;
                                if (totalPages <= 5) {
                                    pageNum = i + 1;
                                } else if (currentPage <= 3) {
                                    pageNum = i + 1;
                                } else if (currentPage >= totalPages - 2) {
                                    pageNum = totalPages - 4 + i;
                                } else {
                                    pageNum = currentPage - 2 + i;
                                }
                                
                                return (
                                    <button
                                        key={pageNum}
                                        onClick={() => handlePageChange(pageNum)}
                                        className={`px-3 py-2 rounded-md ml-2 leading-tight ${pageNum === currentPage 
                                            ? `${isDarkMode ? 'bg-gray-700 text-white' : 'bg-blue-50 text-blue-600'}`
                                            : `${isDarkMode ? 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white' : 'bg-white text-gray-500 hover:bg-gray-100 hover:text-gray-700'}`
                                        }`}
                                    >
                                        {pageNum}
                                    </button>
                                );
                            })}
                            
                            <button 
                                onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                                disabled={currentPage === totalPages}
                                className={`px-3 py-2 leading-tight ${currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : ''} ${isDarkMode ? 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white' : 'bg-white text-gray-500 hover:bg-gray-100 hover:text-gray-700'} rounded-r-lg`}
                            >
                                <ChevronRightIcon size={16} />
                            </button>
                        </div>
                    </div>
                </nav>
            </div>
        </main>
    );
};
export default OrdersPage;