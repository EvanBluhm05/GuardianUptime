// uptime-monitor-frontend/src/theme/AppTheme.jsx
import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
// Removed PaletteMode import as it's a TypeScript type

// A very basic theme for now. You'd expand this with your actual design tokens.
// This is a minimal example to get rid of the import error.
export const getDesignTokens = (mode) => ({ // Removed ': PaletteMode'
  palette: {
    mode,
    ...(mode === 'light'
      ? {
          // palette values for light mode
          primary: {
            main: '#1976d2', // Example primary color
          },
          secondary: {
            main: '#dc004e', // Example secondary color
          },
          background: {
            default: '#fff',
            paper: '#fff',
          },
        }
      : {
          // palette values for dark mode
          primary: {
            main: '#90caf9',
          },
          secondary: {
            main: '#f48fb1',
          },
          background: {
            default: '#121212',
            paper: '#1d1d1d',
          },
        }),
  },
  // Add other theme properties like typography, components, etc.
});


// Context for color mode
export const ColorModeContext = React.createContext({ toggleColorMode: () => {} });

export default function AppTheme(props) { // Removed type annotation for props
  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');
  const [mode, setMode] = React.useState(prefersDarkMode ? 'dark' : 'light'); // Removed '<PaletteMode>'

  const colorMode = React.useMemo(
    () => ({
      toggleColorMode: () => {
        setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
      },
    }),
    [],
  );

  const theme = React.useMemo(() => createTheme(getDesignTokens(mode)), [mode]);

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        {props.children}
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}