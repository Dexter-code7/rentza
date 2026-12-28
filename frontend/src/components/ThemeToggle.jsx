import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeProvider';
import '../index.css';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="theme-toggle-btn"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <Sun size={20} color="#d4a853" />
      ) : (
        <Moon size={20} color="#64748b" />
      )}
    </button>
  );
}
