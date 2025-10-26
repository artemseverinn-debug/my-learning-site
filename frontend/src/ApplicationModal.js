// frontend/src/ApplicationModal.js

import React from 'react';
import { useModal } from './context/ModalContext'; // Наш хук для керування станом
import ApplicationForm from './ApplicationForm'; // Наша існуюча форма

// Імпортуємо компоненти MUI для модального вікна
import { 
  Dialog,         // Саме вікно
  DialogContent,  // Контентна частина
  DialogTitle,    // Заголовок
  IconButton,     // Кнопка-іконка
  Box             // Для позиціонування
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close'; // Іконка "X"

function ApplicationModal() {
  // Отримуємо стан та функції з нашого глобального Контексту
  const { isModalOpen, closeModal } = useModal();

  return (
    // 'open' та 'onClose' керують видимістю вікна
    <Dialog 
      open={isModalOpen} 
      onClose={closeModal} 
      maxWidth="sm" // Встановлюємо максимальну ширину
      fullWidth     // Займає всю доступну ширину (до maxWidth)
    >
      
      {/* Заголовок модального вікна */}
      <DialogTitle sx={{ m: 0, p: 2 }}>
        Зворотний зв’язок
        
        {/* Кнопка "Закрити" (X) у кутку */}
        <IconButton
          aria-label="close"
          onClick={closeModal}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      {/* Вміст (наша форма) */}
      <DialogContent dividers>
        {/* <ApplicationForm /> не має рамки, тому він ідеально впишеться */}
        <ApplicationForm />
      </DialogContent>
      
    </Dialog>
  );
}

export default ApplicationModal;