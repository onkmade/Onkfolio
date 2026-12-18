import { useState } from "react";


export function ThemeToggle(){
    const [ theme, setTheme] = useState('dark-theme');

    function toggleTheme(){
        const nextTheme = theme === 'dark-theme' ? 'light-theme': 'dark-theme';
        document.documentElement.dataset.theme = nextTheme
        setTheme(nextTheme);
    }

    return <button onClick={toggleTheme} className="cursor-pointer">Theme</button>
}