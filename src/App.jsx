import React from 'react';
import WallCalendar from './components/WallCalendar';
import './index.css';

function App() {
  return (
    <div className="app-container" style={{ 
      width: '100vw', 
      minHeight: '100vh', 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center',
      padding: '2rem'
    }}>
      <WallCalendar />
    </div>
  );
}

export default App;
