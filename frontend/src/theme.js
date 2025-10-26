// frontend/src/theme.js

import { createTheme } from '@mui/material/styles';

// Ваші фірмові кольори (я взяв їх з ваших скріншотів)
const VIXON_GREEN = '#7CB342'; // Ваш основний зелений
const VIXON_ORANGE = '#F9A825'; // Ваш помаранчевий/жовтий для кнопок

const theme = createTheme({
  // 1. Палітра кольорів
  palette: {
    primary: {
      main: VIXON_GREEN, // Головний колір (AppBar, кнопки)
      contrastText: '#ffffff', // Колір тексту на ньому (білий)
    },
    secondary: {
      main: VIXON_ORANGE, // Додатковий колір (акцентні кнопки)
      contrastText: '#000000', // Колір тексту на ньому (чорний)
    },
    // (Можна налаштувати фон, текст тощо)
    background: {
      default: '#FFFFFF', // За замовчуванням фон білий
      paper: '#FFFFFF',
    },
  },

  // 2. Налаштування типографіки (шрифти)
  typography: {
    // (Поки що залишимо Roboto, але тут можна підключити ваш шрифт)
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700, // Жирні заголовки
    },
    h2: {
      fontWeight: 700,
    },
    h3: {
      fontWeight: 700,
    },
  },

  // 3. Перевизначення стилів компонентів
  components: {
    // Наприклад, зробимо кнопки більш заокругленими
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 20, // Більш круглі кнопки
          textTransform: 'none', // Не писати ВЕЛИКИМИ ЛІТЕРАМИ
          fontWeight: 'bold',
        },
        containedSecondary: {
            // Стилі для помаранчевої кнопки
            color: '#000000', // Чорний текст
        }
      },
    },
  },
});

export default theme;