import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {


  return (
    <>

    {/* <!-- Левая колонка со списком чатов --> */}
    <div className="chats-sidebar">
        
        {/* <!-- Верхняя часть сайдбара - профиль и поиск --> */}
        <div className="sidebar-top">
        <div className="poisk">
                    <input type="search" className="poisk-input" placeholder="Поиск..." aria-label="Поиск"/> 
                    <button className="poisk-button">    
                    </button>
                </div>
               
            </div>
        
        
        {/* <!-- Список всех чатов --> */}

        {/* <!-- Первый чат - активный --> */}
<div className="chat-item active">
    <div className="chat-avatar">
        <div className="avatar-image"></div>
        <div className="status-indicator online"></div>
    </div>
    <div className="chat-details">
        <div className="chat-header1">
            <div className="chat-name">Володя</div>
            <div className="last-time">12:40</div>
        </div>
        <div className="chat-preview">
            <div className="last-message-container">
                <div className="last-message">Привет! Как дела?</div>
             
            </div>
        </div>
    </div>
</div>

{/* <!-- Второй чат --> */}
<div className="chat-item">
    <div className="chat-avatar">
        <div className
        ="avatar-image"></div>
        <div className="status-indicator offline"></div>
    </div>
    <div className="chat-details">
        <div className="chat-header1">
            <div className="chat-name">Мария</div>
            <div className="last-time">11:20</div>
        </div>
        <div className="chat-preview">
            <div className="last-message-container">
                <div className="last-message">Жду твоего ответа</div>
                
            </div>
        </div>
    </div>
</div>

{/* <!-- Третий чат --> */}
<div className="chat-item">
    <div className="chat-avatar">
        <div className="avatar-image"></div>
        <div className="status-indicator online"></div>
    </div>
    <div className="chat-details">
        <div className="chat-header1">
            <div className="chat-name">Алексей</div>
            <div className="last-time">10:15</div>
        </div>
        <div className="chat-preview">
            <div className="last-message-container">
                <div className="last-message">Договорились на завтра в 15:00, встретимся у главного входа в офис</div>
              
            </div>
            <div className="unread-badge"></div>
        </div>
    </div>
</div>

      
       

{/* <!-- Нижняя часть сайдбара - кнопка нового чата --> */}
            <div className="sidebar-bottom">
                <div className="user-avatar"></div>
                <button className="new-chat-button">
                    <i className="fas fa-plus"></i>
                    <span>Новый чат</span>
                </button>
            </div>

    </div>

    {/* <!-- Основная область переписки --> */}
    <div className="chat-main">
        
        {/* <!-- Шапка чата с информацией о собеседнике --> */}
        <div className="chat-header">
            <div className="chat-user-info">
                <div className="user-avatar">
                    <div className="avatar-image"></div>
                    <div className="status-indicator online"></div>
                </div>
                <div className="user-details">
                    <div className="user-name">Володя</div>
                    <div className="user-status">в сети</div>
                </div>
            </div>
            
            {/* <!-- Кнопки действий в чате --> */}
            <div className="chat-actions">
                <button className="action-button" title="Поиск по сообщениям">
                    <i className="fas fa-search"></i>
                </button>
                <button className="action-button" title="Меню">
                    <i className="fas fa-ellipsis-v"></i>
                </button>
            </div>
        </div>
        
        {/* <!-- Область где отображаются все сообщения --> */}
        <div className="messages-area">
            
            {/* <!-- Разделитель даты --> */}
            <div className="date-separator">
            </div>
            
            {/* <!-- Полученное сообщение --> */}
            <div className="message received">
                <div className="message-avatar">
                    <div className="avatar-image small"></div>
                </div>
                <div className="message-content">
                    <div className="message-bubble">
                        <div className="message-text">Привет! Как твои дела?</div>
                        <div className="message-time">12:40</div>
                    </div>
                </div>
            </div>
            
            {/* <!-- Отправленное сообщение --> */}
            <div className="message sent">
                <div className="message-content">
                    <div className="message-bubble">
                        <div className="message-text">Привет! Всё отлично, работаю над новым проектом. А у тебя как?</div>
                        <div className="message-time">12:41</div>
                    </div>
                </div>
            </div>
            
            {/* <!-- Полученное сообщение --> */}
            <div className="message received">
                <div className="message-avatar">
                    <div className="avatar-image small"></div>
                </div>
                <div className="message-content">
                    <div className="message-bubble">
                        <div className="message-text">Тоже всё хорошо! Завтра собираемся с ребятами в кино, хочешь с нами?</div>
                        <div className="message-time">12:42</div>
                    </div>
                </div>
            </div>
            
            {/* <!-- Индикатор набора сообщения --> */}
            <div className="typing-indicator">
                <div className="message-avatar">
                    <div className="avatar-image small"></div>
                </div>
                <div className="message-content">
                    <div className="message-bubble typing">
                        <div className="typing-dots">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </div>
                </div>
            </div>
            
        </div>
        
        {/* <!-- Панель ввода сообщения --> */}
        <div className="input-panel">
            {/* <!-- Кнопки слева от поля ввода --> */}
            <div className="input-buttons">
                <button className="input-button" title="Прикрепить файл">
                    <i className="fas fa-paperclip"></i>
                </button>
                <button className="input-button" title="Смайлики">
                    <i className="far fa-smile"></i>
                </button>
            </div>
            
            {/* <!-- Основное поле ввода текста --> */}
            <input type="text" className="message-input" placeholder="Введите сообщение..."/> 
            
            {/* <!-- Кнопка отправки --> */}
            <button className="send-button" title="Отправить сообщение">
            </button>
        </div>
    </div>

   


    </>
  )
}

export default App
