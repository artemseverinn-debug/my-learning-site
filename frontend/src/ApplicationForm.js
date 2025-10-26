// frontend/src/ApplicationForm.js

import React, { useState } from 'react';
import axios from 'axios';

// 1. Импортируем компоненты MUI
import {
  TextField,
  Button,
  Box,
  Typography, // Для заголовка
  Alert,      // Для сообщений
  CircularProgress // Индикатор загрузки
} from '@mui/material';

function ApplicationForm() {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone_number: '',
    course_name: 'Рекваліфікація'
  });

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errors, setErrors] = useState({}); // Объект для ошибок валидации

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
    
    // Очищаем ошибку для поля, которое пользователь редактирует
    if (errors[name]) {
      setErrors(prevErrors => ({
        ...prevErrors,
        [name]: null
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMessage('');
    setErrors({});

    try {
      const response = await axios.post(
        'http://127.0.0.1:8000/api/applications/create/', 
        formData
      );

      setSuccessMessage(response.data.detail);
      setFormData({
        full_name: '',
        email: '',
        phone_number: '',
        course_name: 'Рекваліфікація'
      });

    } catch (err) {
      if (err.response && err.response.status === 400) {
        // Сервер вернул ошибки валидации (для каждого поля)
        setErrors(err.response.data);
      } else {
        // Общая ошибка (сервер недоступен и т.д.)
        setErrors({ general: 'Не вдалося відправити заявку. Спробуйте пізніше.' });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    // 2. Используем Box как контейнер для формы
    <Box 
      sx={{ 
        width: '100%', 
        maxWidth: 600, 
        p: 3, // Внутренние отступы
        border: '1px solid #ddd', 
        borderRadius: 2, // Закругленные углы
        boxShadow: 1 // Легкая тень
      }}
    >
      <Typography variant="h4" component="h2" gutterBottom>
        Запис на навчання
      </Typography>
      
      {/* 3. Используем <Box component="form"> */}
      <Box component="form" onSubmit={handleSubmit} noValidate>
        
        {/* Поле Имя */}
        <TextField
          label="Повне ім'я"
          variant="outlined"
          name="full_name"
          value={formData.full_name}
          onChange={handleChange}
          required
          fullWidth
          margin="normal" // Добавляет отступы сверху и снизу
          disabled={loading}
          // Отображение ошибки, если она есть
          error={!!errors.full_name} 
          helperText={errors.full_name ? errors.full_name[0] : ''}
        />

        {/* Поле Email */}
        <TextField
          label="Email"
          variant="outlined"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          fullWidth
          margin="normal"
          disabled={loading}
          error={!!errors.email}
          helperText={errors.email ? errors.email[0] : ''}
        />

        {/* Поле Телефон */}
        <TextField
          label="Номер телефону"
          variant="outlined"
          type="tel"
          name="phone_number"
          value={formData.phone_number}
          onChange={handleChange}
          required
          fullWidth
          margin="normal"
          disabled={loading}
          error={!!errors.phone_number}
          helperText={errors.phone_number ? errors.phone_number[0] : ''}
        />
        
        {/* (Опционально) Выбор курса. 
            Мы можем использовать TextField как выпадающий список.
            Пока оставим так, как было (скрытое поле), 
            но можно легко заменить на <Select> от MUI. 
        */}

        {/* 4. Блок для кнопки и сообщений */}
        <Box sx={{ mt: 2 }}>
          {/* Кнопка отправки */}
          <Button
            type="submit"
            variant="contained"
            size="large"
            disabled={loading}
            fullWidth
            sx={{ height: '56px' }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Записатися'}
          </Button>

          {/* Сообщение об успехе */}
          {successMessage && (
            <Alert severity="success" sx={{ mt: 2 }}>
              {successMessage}
            </Alert>
          )}

          {/* Общие ошибки */}
          {errors.general && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {errors.general}
            </Alert>
          )}
        </Box>

      </Box>
    </Box>
  );
}

export default ApplicationForm;