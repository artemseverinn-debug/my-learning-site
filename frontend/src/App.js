// frontend/src/App.js

import React from 'react';
import './App.css';
import { Routes, Route } from 'react-router-dom';

// Імпортуємо наш Макет і Сторінки
import Layout from './Layout';
import HomePage from './pages/HomePage';
import CertificatePage from './pages/CertificatePage';
import FaqPage from './pages/FaqPage';

function App() {
  return (
    <Routes>
      {/* Створюємо головний маршрут "/", який використовує наш <Layout />.
        Всі інші маршрути будуть "вкладеними" в нього.
      */}
      <Route path="/" element={<Layout />}>
        
        {/* 'index' - це маршрут за замовчуванням (те саме, що path="/") */}
        <Route index element={<HomePage />} /> 
        
        <Route path="check-certificate" element={<CertificatePage />} />
        <Route path="faq" element={<FaqPage />} />

        {/* Тут можна додати сторінку 404 (Not Found) */}
        {/* <Route path="*" element={<div>Сторінку не знайдено</div>} /> */}

      </Route>
    </Routes>
  );
}

export default App;