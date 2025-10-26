// frontend/src/context/ModalContext.js
import React, { createContext, useState, useContext } from 'react';

// 1. Створюємо сам контекст
const ModalContext = createContext();

// 2. Створюємо "Провайдер" - компонент, який буде 
//    обгортати наш додаток і надавати йому стан
export function ModalProvider({ children }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <ModalContext.Provider value={{ isModalOpen, openModal, closeModal }}>
      {children}
    </ModalContext.Provider>
  );
}

// 3. Створюємо "Хук" - легкий спосіб отримати
//    openModal/closeModal у будь-якому компоненті
export const useModal = () => useContext(ModalContext);