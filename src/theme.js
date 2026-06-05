import { createTheme } from '@mui/material/styles';

// Traployee brand colors
const colors = {
  darkBg: '#ffffff',
  secondaryBg: '#435663',
  accent: '#A3B087',
  textLight: '#FFF8D4',
  error: '#f44336',
  warning: '#FF9800',
  info: '#2196F3',
  success: '#4CAF50',
};

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: colors.accent,
      contrastText: colors.darkBg,
    },
    secondary: {
      main: colors.secondaryBg,
      contrastText: colors.textLight,
    },
    background: {
      default: colors.darkBg,
      paper: colors.secondaryBg,
    },
    text: {
      primary: colors.textLight,
      secondary: colors.accent,
    },
    error: {
      main: colors.error,
    },
    warning: {
      main: colors.warning,
    },
    info: {
      main: colors.info,
    },
    success: {
      main: colors.success,
    },
  },
  typography: {
    fontFamily: '"Segoe UI", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 600,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 600,
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 600,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 600,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          padding: '8px 24px',
          borderRadius: '25px',
        },
        contained: {
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: colors.secondaryBg,
          borderRadius: '16px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
          border: `1px solid ${colors.accent}20`,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          background: colors.secondaryBg,
          borderRadius: '16px',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: colors.secondaryBg,
          boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          fontWeight: 600,
          color: colors.accent,
        },
        root: {
          borderBottom: `1px solid ${colors.accent}30`,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
        },
      },
    },
  },
});