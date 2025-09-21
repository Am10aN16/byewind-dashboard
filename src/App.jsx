import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import RightSidebar from "./components/RightPanel";
import Dashboard from "./pages/Dashboard";
import { useTheme } from "./context/ThemeContext";
import { useState } from "react";
import OrdersPage from "./pages/OrdersList";

export default function App() {
  const { theme } = useTheme();
  const isDarkMode = theme === "dark";
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('Default');

  const renderPage = () => {
    switch (currentPage) {
      case 'Default':
        return <Dashboard />;
      case 'eCommerce':
        return <OrdersPage />;
      // Add other cases for other pages here
      default:
        return <Dashboard />;
    }
  }

  return (
    <div className="font-sans">
      <div className={`flex h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-white'} ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>
        {/* Mobile Sidebar Overlay */}
        {isMobileMenuOpen && (
          <div 
            className="fixed inset-0 z-40 md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <div className="fixed inset-0 bg-black bg-opacity-50"></div>
          </div>
        )}
        
        {/* Sidebar - Mobile overlay, tablet+ normal */}
        <div className={`fixed md:relative z-50 md:z-auto transform transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0`}>
          <Sidebar onClose={() => setIsMobileMenuOpen(false)} currentPage={currentPage} setCurrentPage={setCurrentPage} />
        </div>
        
        {/* Main content area */}
        <div className="flex-1 flex flex-col min-w-0">
          <Navbar onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
          {renderPage()}
        </div>
        
        {/* Right sidebar - Hidden on mobile and tablet, visible on desktop */}
       {
        currentPage === 'Default' && (
            <div className="hidden xl:flex">
              <RightSidebar />
            </div>
        )
       } 
      </div>
    </div>
  );
}
