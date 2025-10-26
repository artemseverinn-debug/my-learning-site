// frontend/src/CertificateSearch.js

import React, { useState } from 'react';
import axios from 'axios';

// 1. Імпортуємо компоненти MUI
import {
  TextField,  // Поле вводу
  Button,     // Кнопка
  Box,        // "Коробка" (div) для компонування
  Alert,      // Сповіщення (для помилок)
  Paper,      // "Аркуш паперу" (для відображення результату)
  Typography, // Для тексту
  CircularProgress // Індикатор завантаження
} from '@mui/material';

function CertificateSearch() {
  const [code, setCode] = useState('');
  const [certificate, setCertificate] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setCertificate(null);
    setError('');

    if (!code) {
      setError('Будь ласка, введіть код сертифіката.');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get(`http://127.0.0.1:8000/api/certificates/${code}/`);
      setCertificate(response.data);
    } catch (err) {
      if (err.response && err.response.data && err.response.data.detail) {
        setError(err.response.data.detail);
      } else {
        setError('Не вдалося підключитися до сервера.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    // 2. Використовуємо Box замість <div>
    <Box sx={{ width: '100%', maxWidth: 600, mt: 2 }}> {/* mt: 2 - відступ зверху */}
      
      {/* 3. Використовуємо <Box component="form"> замість <form> */}
      <Box 
        component="form" 
        onSubmit={handleSubmit} 
        sx={{ display: 'flex', alignItems: 'center', gap: 2 }} // gap: 2 - відступ між елементами
      >
        {/* 4. Замінюємо <input> на <TextField> */}
        <TextField
          label="Код сертифіката" // Напис, який красиво анімується
          variant="outlined"       // Стиль з рамкою
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          fullWidth                // Займає всю доступну ширину
          disabled={loading}
        />
        
        {/* 5. Замінюємо <button> на <Button> */}
        <Button
          type="submit"
          variant="contained" // Стиль з кольоровим фоном
          size="large"        // Робимо кнопку більшою
          disabled={loading}
          sx={{ height: '56px' }} // Вирівнюємо по висоті з TextField
        >
          {/* 6. Показуємо індикатор завантаження під час запиту */}
          {loading ? <CircularProgress size={24} color="inherit" /> : 'Знайти'}
        </Button>
      </Box>

      {/* 7. Блок для відображення результатів */}
      <Box sx={{ mt: 3 }}>
        {/* 8. Використовуємо <Alert> для помилок */}
        {error && (
          <Alert severity="error">{error}</Alert>
        )}

        {/* 9. Використовуємо <Paper> для результату */}
        {certificate && (
          <Paper 
            elevation={3} // Тінь
            sx={{ p: 3, mt: 2, textAlign: 'left' }} // p: 3 - внутрішні відступи
          >
            <Typography variant="h5" component="h3" gutterBottom>
              Сертифікат знайдено!
            </Typography>
            <Typography><strong>Код:</strong> {certificate.code}</Typography>
            <Typography><strong>Власник:</strong> {certificate.holder_name}</Typography>
            <Typography><strong>Курс:</strong> {certificate.course_name}</Typography>
            <Typography><strong>Дата видачі:</strong> {certificate.issue_date}</Typography>
            <Typography>
              <strong>Статус:</strong> {certificate.is_valid ? 'Дійсний' : 'Недійсний'}
            </Typography>
          </Paper>
        )}
      </Box>
    </Box>
  );
}

export default CertificateSearch;