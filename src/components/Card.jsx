import { useTheme } from "../context/ThemeContext";

export const Card = ({ children, className = '' }) => {
  const { theme } = useTheme();
    const isDarkMode = theme === "dark";

    return (
        <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-[#F7F9FB]'} p-6 rounded-xl shadow-md ${className}`}>
        {children}
    </div>
    );
};