// frontend/src/pages/HomePage.js

import React from 'react';
import { useModal } from '../context/ModalContext'; // Импорт хука для модального окна
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Card,
  CardContent,
  Paper,
  CardMedia
} from '@mui/material'; // Импорт компонентов MUI
import Slider from 'react-slick'; // Импорт слайдера

// URL изображений (из вашего HTML/предыдущих шагов)
const heroImageUrl = "https://vixon.com.ua/wp-content/uploads/2022/07/hero-1x.png";

// Данные (убедитесь, что они здесь присутствуют из предыдущих шагов)
const sliderSettings = {
  dots: true, infinite: true, speed: 500, slidesToShow: 3, slidesToScroll: 1,
  responsive: [ { breakpoint: 1024, settings: { slidesToShow: 2 } }, { breakpoint: 600, settings: { slidesToShow: 1 } } ]
};
const reviews = [
  { name: "Людмила Л.", text: "Проходили у Віксон консультацію...", date: "24.05.2023" },
  { name: "Світлана П.", text: "Синочок ходить на заняття...", date: "04.07.2022" },
  { name: "Ира", text: "Дистанционка в школе...", date: "25.04.2023" },
  { name: "Marina Lei", text: "Результати моєї дитини...", date: "14.05.2023" }
];
const opportunities = [
  { text: '4-5 років', img: 'https://vixon.com.ua/wp-content/uploads/2022/09/Bez-zagolovka-1.png' },
  { text: '6-7 років', img: 'https://vixon.com.ua/wp-content/uploads/2022/09/Bez-zagolovka-6.png' },
  { text: '8-9 років', img: 'https://vixon.com.ua/wp-content/uploads/2022/09/Bez-zagolovka-5.png' },
  { text: '10-11 років', img: 'https://vixon.com.ua/wp-content/uploads/2022/09/Bez-zagolovka-10.png' }
];
const certificates = [
  "https://vixon.com.ua/wp-content/uploads/2022/08/18.png",
  "https://vixon.com.ua/wp-content/uploads/2022/08/Rysunok1.png",
  "https://vixon.com.ua/wp-content/uploads/2022/08/2.jpg",
  "https://vixon.com.ua/wp-content/uploads/2022/08/Stazhuvannya_-Finlyandiya_page-0001.jpg",
  "https://vixon.com.ua/wp-content/uploads/2022/08/11.png",
  "https://vixon.com.ua/wp-content/uploads/2022/08/17.png",
  "https://vixon.com.ua/wp-content/uploads/2024/02/Vikson.png"
];
const perks = [
  { text: "Розвиток біологічних механізмів мозку", img: "https://vixon.com.ua/wp-content/uploads/2022/08/Rysunok33.png" },
  { text: "Інтеграція знань", img: "https://vixon.com.ua/wp-content/uploads/2022/08/Rysunok6-1.png" },
  { text: "Сприяння внутрішній мотивації", img: "https://vixon.com.ua/wp-content/uploads/2022/08/casual-life-3d-boy-looking-at-the-globe-through-magnifying-glass.png" },
  { text: "Формування м'яких навичок", img: "https://vixon.com.ua/wp-content/uploads/2022/08/casual-life-3d-young-couple-sitting-on-the-floor-and-reading-books.png" }
];
// --- Конец данных ---

function HomePage() {
  const { openModal } = useModal(); // Получаем функцию открытия модального окна

  return (
    <> {/* React Fragment для группировки секций */}

{/* === СЕКЦИЯ 1: HERO (Разметка исправлена) === */}
      <Box
        sx={{
          // Полноширинный зеленый фон
          background: 'linear-gradient(180deg, #6BBC60 0%, #56A04C 44.6%, #55A04A 61.84%, #6BBC60 100%)',
          color: 'primary.contrastText',
          py: { xs: 0, md: 0, p:0, m:0 }, // Скорректированные отступы
          overflow: 'hidden', // По-прежнему скрываем выходящее за пределы
        }}
      >
        {/* Контейнер центрирует контент */}
        <Container maxWidth="lg">
          {/* Сетка для колонок текста и изображения */}
          <Grid container spacing={1} alignItems="center">

            {/* Колонка 1: Текст */}
            {/* Используем 'item' для ясности, хотя в v2 необязательно */}
            <Grid item xs={12} md={6}>
              <Typography
                variant="h2" component="h1" gutterBottom
                sx={{
                  fontWeight: 'bold',
                  fontSize: { xs: '2.5rem', md: '48px' }, // Адаптивный размер шрифта
                  textShadow: '3px 3px 6px rgba(21, 20, 8, 0.25)',
                  maxWidth: '600px', // Ограничиваем ширину текста
                }}
              >
                Наповнюй освіту сенсом разом із Vixon School
              </Typography>
              <Typography
                variant="h6" component="p"
                sx={{
                  mb: 4,
                  textShadow: '3px 3px 6px rgba(21, 20, 8, 0.25)',
                  maxWidth: '420px', // Ограничиваем ширину текста
                }}
              >
                Інтегровані курси для дітей дошкільного й молодшого шкільного віку
              </Typography>
              <Button
                variant="contained" size="large" color="secondary" onClick={openModal}
                sx={{
                  minWidth: '285px',
                  boxShadow: '7px 7px 6px rgba(98, 90, 20, 0.25)',
                }}
              >
                Записатись
              </Button>
            </Grid>

            {/* Колонка 2: Изображение (Теперь внутри сетки) */}
            <Grid item xs={12} md={6} sx={{ textAlign: { xs: 'center', md: 'right' } }}> {/* Центр на мобильных, право на десктопе */}
              <Box
                component="img"
                src={heroImageUrl}
                alt="Діти навчаються"
                sx={{
                  // Убрали абсолютное позиционирование
                  maxWidth: '100%', // Гарантирует, что изображение не выйдет за контейнер
                  height: 'auto', // Сохраняет пропорции
                  maxHeight: { xs: 500, sm: 500, md: 540 }, // Контролируем макс. высоту
                  borderRadius: 2, // Скругленные углы
                  mt: { xs: 4, md: 0 }, // Добавляем отступ сверху на мобильных
                }}
              />
            </Grid>

          </Grid>
        </Container>
      </Box>
      {/* === СЕКЦИЯ 2: МОЖЛИВОСТИ (Grid v2 Correct) === */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h3" component="h2" align="center" gutterBottom>
          Можливості для навчання
        </Typography>
        <Grid
          container
          spacing={{ xs: 3, md: 8 }}
          sx={{ mt: 4 }}
          columns={{ xs: 4, sm: 8, md: 12 }} // Correct v2
        >
          {opportunities.map((item) => (
            // Correct v2 item spans
            <Grid xs={4} sm={4} md={3} key={item.text} sx={{ textAlign: 'center' }}> {/* NO 'item' prop */}
              <Box
                sx={{
                  width: { xs: 150, md: 221 }, height: { xs: 150, md: 221 },
                  margin: '0 auto 16px', borderRadius: '50%',
                  overflow: 'hidden', border: '3px solid', borderColor: 'primary.main',
                }}
              >
                <Box
                  component="img" src={item.img} alt={item.text}
                  sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </Box>
              <Typography
                variant="h6"
                sx={{
                  background: '#F4FFF6', boxShadow: '1.57px 4.73px 11.03px rgba(153, 175, 153, 0.25)',
                  borderRadius: '6px', py: { xs: 1, md: 2 },
                  display: 'inline-block', px: 3, mt: 2
                }}
              >
                {item.text}
              </Typography>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* === СЕКЦИЯ 3: ПРО НАС (Grid v2 Correct) === */}
      <Container
        maxWidth="lg"
        sx={{
          py: 8, // Заменил my на py
          pb: { xs: 8, md: '160px' },
          textAlign: 'center'
        }}
      >
        <Typography
            variant="h3" component="h2" gutterBottom
            sx={{ mb: { xs: 4, md: '82px' } }}
         >
            VIXON SCHOOL
         </Typography>
         {/* Grid v2: Указываем columns */}
         <Grid container justifyContent="center" columns={{ xs: 4, md: 12 }}>
            {/* Grid v2: Указываем, сколько колонок занять */}
            <Grid xs={4} md={8} sx={{ mx: 'auto' }}> {/* NO 'item' prop */}
                <Typography
                  variant="h5" component="h3" gutterBottom
                  sx={{ fontWeight: 600, mb: 4 }}
                >
                  Як організовано навчання
                </Typography>
                {/* Paragraphs... */}
                <Typography variant="body1" sx={{ mb: 1, textAlign: 'justify', fontSize: { xs: '1rem', md: '20px' }, lineHeight: { xs: 1.5, md: '27px' }, maxWidth: '584px', mx: 'auto' }}>
                  Заняття у Vixon School – це навігація дитини в пошуку відповідей...
                </Typography>
                <Typography variant="body1" sx={{ mb: 1, textAlign: 'justify', fontSize: { xs: '1rem', md: '20px' }, lineHeight: { xs: 1.5, md: '27px' }, maxWidth: '584px', mx: 'auto' }}>
                  Наша команда використовує можливості середовища...
                </Typography>
                <Typography variant="body1" sx={{ mb: 4, textAlign: 'justify', fontSize: { xs: '1rem', md: '20px' }, lineHeight: { xs: 1.5, md: '27px' }, maxWidth: '584px', mx: 'auto' }}>
                  Навчання здійснюється за авторською апробованою методикою...
                </Typography>
            </Grid>
         </Grid>
      </Container>

      {/* === СЕКЦИЯ 4: ПРЕИМУЩЕСТВА (Grid v2 Correct) === */}
      <Box sx={{ py: 8, bgcolor: 'primary.main', color: 'primary.contrastText' }}>
        <Container maxWidth="lg">
          {/* Grid v2: Указываем columns */}
          <Grid container spacing={4} columns={{ xs: 4, sm: 8, md: 12 }}>
            {perks.map((perk, index) => (
              // Grid v2: Указываем, сколько колонок занять
              // xs={4} -> 1 (4/4=1); sm={4} -> 2 (8/4=2); md={3} -> 4 (12/3=4)
              <Grid xs={4} sm={4} md={3} key={index} sx={{ textAlign: 'center' }}> {/* NO 'item' prop */}
                <Box
                  component="img" src={perk.img} alt={perk.text}
                  sx={{ height: 100, width: 'auto', maxWidth: '100%', mb: '26px' }}
                />
                <Typography
                  variant="h6" component="p"
                  sx={{ fontSize: { xs: '1rem', md: '18px' }, lineHeight: 1.3 }}
                >
                  {perk.text}
                </Typography>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* === СЕКЦИЯ 5: ОТЗЫВЫ (No problematic Grid items) === */}
      <Box sx={{ py: { xs: 8, md: '160px' }, bgcolor: '#f5f5f5' }}>
        <Container maxWidth="lg">
          <Typography
            variant="h3" component="h2" align="center" gutterBottom
            sx={{ mb: { xs: 4, md: '50px' } }}
          >
            Відгуки про нашу роботу
          </Typography>
          <Box sx={{
              mt: 4, px: { xs: 0, md: '110px' }, // Убрал боковые отступы на мобильных
              mx: { xs: 0, md: -3 }, // Убрал негативный margin на мобильных
              '.slick-slide > div': { px: { xs: 1, md: 3 }, pb: 3, pt: 1 } // Уменьшил отступы слайда на мобильных
            }}
          >
            <Slider {...sliderSettings}>
              {reviews.map((review, index) => (
                <Card
                  key={index}
                  sx={{
                    height: '100%', display: 'flex', flexDirection: 'column',
                    boxShadow: '0px 5px 10px #E0F2DE', p: '25px'
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: '24px' }}>
                    <Box sx={{ width: 50, height: 50, borderRadius: '50%', bgcolor: 'grey.300', mr: 2 }} />
                    <Typography variant="h6" component="h4" sx={{ fontWeight: 700 }}>
                      {review.name}
                      </Typography>
                  </Box>
                  <CardContent sx={{ flexGrow: 1, p: 0 }}>
                    <Typography variant="body1" color="text.secondary" sx={{ my: 2, lineHeight: 1.5 }}>
                      {review.text}
                    </Typography>
                  </CardContent>
                  <CardContent sx={{ pt: 0, p: 0 }}>
                    <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 'medium' }}>
                      {review.date}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Slider>
          </Box>
        </Container>
      </Box>

{/* === СЕКЦИЯ 6: КВАЛИФИЦИРОВАННАЯ КОМАНДА (Grid v2 Correct) === */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography
          variant="h3" component="h2" align="center" gutterBottom
          sx={{ mb: { xs: '20px', md: '48px' } }}
        >
          Квалифицированная команда
        </Typography>

        {/* 1. Grid Контейнер: Определяем общее количество колонок */}
        <Grid
          container
          // Определяем отступы между элементами
          spacing={{ xs: 2, md: 4 }}
          sx={{ mt: 4 }} // Отступ сверху от заголовка
          justifyContent="center" // Центрируем элементы по горизонтали
          alignItems="stretch" // Выравниваем элементы по высоте
          // Определяем количество колонок в сетке для разных экранов:
          // xs: 4 колонки (чтобы 1 элемент занимал всю ширину)
          // sm: 8 колонок (чтобы 2 элемента занимали всю ширину)
          // md: 12 колонок (стандартная сетка для десктопа)
          columns={{ xs: 4, sm: 8, md: 12 }}
        >
          {/* 2. Цикл по сертификатам */}
          {certificates.map((certUrl, index) => (
            // 3. Grid Элемент: Указываем, сколько колонок занять (БЕЗ 'item')
            // xs={4}: Занять 4 из 4 колонок = 1 элемент в ряду
            // sm={4}: Занять 4 из 8 колонок = 2 элемента в ряду
            // md={4}: Занять 4 из 12 колонок = 3 элемента в ряду
            <Grid xs={4} sm={4} md={4} key={index} sx={{ display: 'flex' }}> {/* Убрали 'item' */}
              <Paper
                elevation={3}
                sx={{
                  p: 1, // Небольшой отступ для рамки
                  overflow: 'hidden',
                  borderRadius: '8px',
                  border: '2px solid',
                  borderColor: 'primary.main', // Зеленая рамка
                  transition: 'transform 0.3s ease',
                  '&:hover': { transform: 'scale(1.03)' },
                  mx: 'auto', // Центрировать Paper, если он уже максимальной ширины
                  width: '100%', // Заполнять доступное пространство Grid
                  display: 'flex',
                  flexDirection: 'column',
                  maxWidth: '350px', // Ограничение макс. ширины сертификата
                }}
              >
                <CardMedia
                  component="img"
                  image={certUrl}
                  alt={`Сертификат ${index + 1}`}
                  sx={{
                    height: 250, // Фиксированная высота для единообразия
                    objectFit: 'contain', // Вписать изображение
                    width: '100%' // Заполнить ширину Paper
                  }}
                />
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
}

export default HomePage;