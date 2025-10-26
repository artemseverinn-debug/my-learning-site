// frontend/src/Footer.js

import React from 'react';
import { Box, Container, Grid, Typography, Link } from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';

// URL логотипа
const footerLogoUrl = "https://vixon.com.ua/wp-content/uploads/2022/07/footer-logo.png";

function Footer() {
  return (
    <Box
      component="footer" // Семантически правильнее использовать <Box component="footer">
      sx={{
        bgcolor: '#282c34', // Темный фон
        color: 'white',      // Белый текст
        py: 6,               // Вертикальные отступы
        mt: 'auto'           // Прижимает футер к низу, если контента мало
      }}
    >
      <Container maxWidth="lg">
        {/* 1. Grid v2: Добавляем columns={12} */}
        <Grid container spacing={5} columns={12}>

          {/* Колонка 1: Логотип и Навигация */}
          {/* 2. Grid v2: Указываем md={4} для 3 колонок */}
          <Grid item xs={12} md={4}>
            <img
              src={footerLogoUrl}
              alt="Vixon Footer Logo"
              style={{ height: '40px', marginBottom: '16px' }}
            />
            <Typography variant="h6" gutterBottom>
              Vixon School
            </Typography>
            <Box component="nav">
              <Link component="a" href="/about" color="inherit" display="block" sx={{ mb: 1 }}>Про нас</Link>
              <Link component="a" href="/faq" color="inherit" display="block" sx={{ mb: 1 }}>Запитання</Link>
              <Link component="a" href="/contacts" color="inherit" display="block" sx={{ mb: 1 }}>Контакти</Link>
            </Box>
          </Grid>

          {/* Колонка 2: Контакты */}
          {/* 2. Grid v2: Указываем md={4} для 3 колонок */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom>
              Контакти
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <LocationOnIcon sx={{ mr: 1.5, color: 'primary.main' }} /> {/* Добавил цвет иконке */}
              <Typography>м. Київ, Україна</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <PhoneIcon sx={{ mr: 1.5, color: 'primary.main' }} />
              <Link href="tel:+380932088453" color="inherit" underline="hover">
                +38 (093) 208-8453
              </Link>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <EmailIcon sx={{ mr: 1.5, color: 'primary.main' }} />
              <Link href="mailto:info@vixon.com.ua" color="inherit" underline="hover">
                E-mail: info@vixon.com.ua
              </Link>
            </Box>
          </Grid>

          {/* Колонка 3: График работы */}
          {/* 2. Grid v2: Указываем md={4} для 3 колонок */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom>
              Графік роботи
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1, maxWidth: 250 }}>
              <Typography>Пн – Пт:</Typography>
              <Typography>08:00 - 19:00</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', maxWidth: 250 }}>
              <Typography>Сб – Нд:</Typography>
              <Typography>09:00 - 18:00</Typography>
            </Box>
          </Grid>

        </Grid>

        {/* Копирайт */}
        <Typography variant="body2" align="center" sx={{ pt: 5, color: 'grey.500' }}>
          © {new Date().getFullYear()} Vixon School. Всі права захищено.
        </Typography>
      </Container>
    </Box>
  );
}

export default Footer;