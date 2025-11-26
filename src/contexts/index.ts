import React from 'react';

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => <>{ children } </>;
export const useTheme = () => ({
    theme: 'light',
    toggleTheme: () => { },
    colors: {
        background: '#FFFFFF',
        text: '#000000',
        primary: '#1a472a',
    }
});
