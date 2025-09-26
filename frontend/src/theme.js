import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#0052D4', light: '#4dabf5', dark: '#002a6f' },
    secondary: { main: '#FF416C' },
    background: { default: '#f4f6f8', paper: '#ffffff' },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h2: { fontWeight: 700, fontSize: '3.5rem', letterSpacing: '-0.5px' },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 600 },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none', fontWeight: 600,
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          transition: 'transform 0.15s ease-in-out',
          '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 6px 10px rgba(0,0,0,0.15)' }
        },
      },
    },
    MuiPaper: { styleOverrides: { root: { boxShadow: '0 4px 20px 0 rgba(0,0,0,0.05)' } } },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 4px 20px 0 rgba(0,0,0,0.05)',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          '&:hover': { transform: 'translateY(-5px)', boxShadow: '0 10px 30px 0 rgba(0,0,0,0.1)' }
        }
      }
    }
  },
});

export default theme;
