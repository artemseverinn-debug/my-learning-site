// frontend/src/Layout.js

import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { useModal } from './context/ModalContext';
import ApplicationModal from './ApplicationModal';
import Footer from './Footer';

import { 
  AppBar, 
  Toolbar, 
  Container, 
  Box, 
  Button, 
  Typography 
} from '@mui/material';

const logoUrl = "https://vixon.com.ua/wp-content/uploads/2022/07/logo-site.png";

function Layout() {
  const { openModal } = useModal();

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <ApplicationModal />

      {/* 1. ШАПКА (AppBar)
          - sx={{ bgcolor: 'white' }} -> Робить фон білим
          - color: 'text.primary' -> Робить текст темним
          - elevation={1} -> Додає легку тінь
      */}
      <AppBar position="static" sx={{ bgcolor: 'white', color: 'text.primary' }} elevation={1}>
        <Container maxWidth="lg">
          <Toolbar disableGutters>
            
            {/* Логотип */}
            <Box component={Link} to="/" sx={{ mr: 2 }}>
              <img 
                src={logoUrl} 
                alt="Vixon School Logo" 
                style={{ height: '40px', display: 'block' }} // Зменшив логотип для білої шапки
              />
            </Box>

            {/* Навігаційні посилання (по центру) */}
            <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'center' }}>
              <Button component={Link} to="/" color="inherit">
                Головна
              </Button>
              {/* <Button component={Link} to="/about" color="inherit">
                Про нас
              </Button> */}
              {/* <Button component={Link} to="/dlya-ditei" color="inherit">
                Для дітей
              </Button> */}
              <Button component={Link} to="/check-certificate" color="inherit">
                Реєстр сертифікатів
              </Button>
              <Button component={Link} to="/faq" color="inherit">
                Запитання
              </Button>
              {/* <Button component={Link} to="/contacts" color="inherit">
                Контакти
              </Button> */}
            </Box>

            {/* Телефон і Кнопка (праворуч) */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', ml: 3 }}>
              <Typography variant="body1" sx={{ mr: 2, fontWeight: 'bold' }}>
                +38 (093) 208-8453
              </Typography>
              <Button 
                variant="contained" 
                color="primary" // Зелена кнопка з нашої теми
                onClick={openModal}
              >
                Зворотний зв'язок
              </Button>
            </Box>
            
          </Toolbar>
        </Container>
      </AppBar>

      {/* 2. ОСНОВНИЙ КОНТЕНТ 
          - Ми видалили <Container> звідси!
          - 'flexGrow: 1' змушує Підвал притискатися до низу
      */}
      <Box component="main" sx={{ flexGrow: 1 }}>
        <Outlet /> 
      </Box>
      
      {/* 3. Підвал (Footer) */}
      <Footer />
    </Box>
  );
}

export default Layout;