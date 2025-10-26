// frontend/src/FaqList.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';

// 1. Імпортуємо компоненти MUI, включаючи Accordion
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
  Alert,
  CircularProgress
} from '@mui/material';
// 2. Імпортуємо іконку для акордеону
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

function FaqList() {
  const [faqData, setFaqData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchFaq = async () => {
      try {
        setLoading(true);
        setError('');
        const response = await axios.get('http://127.0.0.1:8000/api/faq/');
        setFaqData(response.data);
      } catch (err) {
        setError('Не вдалося завантажити список питань.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchFaq();
  }, []);

  // ----- Відображення (Рендеринг) -----

  // 3. Замінюємо <p>Загрузка...</p> на <CircularProgress /> для узгодженості
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  // 4. Замінюємо <p>...</p> на <Alert> для помилок
  if (error) {
    return <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>;
  }

  return (
    <Box sx={{ width: '100%', maxWidth: 800, mt: 2 }}>
      <Typography variant="h4" component="h2" gutterBottom>
        Часті Питання (FAQ)
      </Typography>
      
      {faqData.length === 0 ? (
        <Typography> На даний момент активних питань немає.</Typography>
      ) : (
        // 5. Проходимо по масиву і створюємо <Accordion> для кожного елемента
        faqData.map((item, index) => (
          <Accordion 
            key={item.id}
            // Розгортаємо перший елемент за замовчуванням
            defaultExpanded={index === 0} 
          >
            {/* 6. AccordionSummary - це видима частина (заголовок) */}
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />} // Іконка стрілки
              aria-controls={`panel${item.id}-content`}
              id={`panel${item.id}-header`}
            >
              <Typography variant="h6">{item.question}</Typography>
            </AccordionSummary>
            
            {/* 7. AccordionDetails - це прихований вміст (відповідь) */}
            <AccordionDetails>
              <Typography sx={{ lineHeight: 1.7 }}>
                {item.answer}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))
      )}
    </Box>
  );
}

export default FaqList;