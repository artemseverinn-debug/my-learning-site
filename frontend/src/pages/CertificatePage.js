// frontend/src/pages/CertificatePage.js
import React from 'react';
import CertificateSearch from '../CertificateSearch';
import { Container, Typography } from '@mui/material'; // 1. Імпорт Container

function CertificatePage() {
  return (
    // 2. Обгортаємо у Container
    <Container maxWidth="md" sx={{ my: 4 }}> 
      <Typography variant="h3" component="h1" gutterBottom align="center">
        Перевірка Сертифіката
      </Typography>
      <CertificateSearch />
    </Container>
  );
}
export default CertificatePage;