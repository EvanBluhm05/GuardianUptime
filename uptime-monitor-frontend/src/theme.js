// /uptime-monitor-frontend/src/theme.js

import { createTheme } from '@mui/material/styles';

// A standard, clean theme object.
const theme = createTheme({
  palette: {
    mode: 'dark', // Using dark mode
    primary: {
      main: '#28a745', // Green accent color
    },
    background: {
      default: '#1a202c', // Dark background
      paper: '#2d3748',   // Color for the card
    },
    text: {
      primary: '#ffffff',
      secondary: '#a0aec0',
    },
  },
  typography: {
    fontFamily: '"Poppins", "Helvetica", "Arial", sans-serif',
  },
});

export default theme;