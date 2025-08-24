import React, { useState } from 'react';
import NotificationList from './components/NotificationList';
import EventTrigger from './components/EventTrigger';
import UserManager from './components/UserManager';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('notifications');
  const [userId, setUserId] = useState('user1'); // Mock user ID

  return (
    <div className="App">
      <header className="App-header">
        <h1>Insyd Notification System</h1>
        <div>
          <button onClick={() => setCurrentView('notifications')}>View Notifications</button>
          <button onClick={() => setCurrentView('trigger')}>Trigger Event</button>
          <button onClick={() => setCurrentView('user')}>Manage Users</button>
        </div>
        <div style={{ paddingTop: '10px' }}>
          <label>
            User ID: 
            <input 
              type="text" 
              value={userId} 
              onChange={(e) => setUserId(e.target.value)} 
            />
          </label>
        </div>
      </header>
      
      <main>
        {currentView === 'notifications' && <NotificationList userId={userId} />}
        {currentView === 'trigger' && <EventTrigger />}
        {currentView === 'user' && <UserManager />}
      </main>
    </div>
  );
}

export default App;