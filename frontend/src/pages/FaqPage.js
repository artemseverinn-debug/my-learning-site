// frontend/src/pages/FaqPage.js
import React from 'react';
import FaqList from '../FaqList';
import { Container } from '@mui/material'; // 1. Імпорт Container

function FaqPage() {
  return (
    // 2. Обгортаємо у Container
    <Container maxWidth="md" sx={{ my: 4 }}> 
      <FaqList />
    </Container>
  );
}
export default FaqPage;