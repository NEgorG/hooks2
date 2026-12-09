import { useTheme } from '../ThemeContext.js';

export function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();
    return (
        <button onClick={toggleTheme}>
            {theme === 'light' ? 'Тёмная' : 'Светлая'}
        </button>
    );
}