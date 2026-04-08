import React from 'react';
import { formatMonth, formatYear } from '../utils/date';
import './ImagePanel.css';

const themes = [
   { id: 'default', src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=1000', label: 'Nature' },
   { id: 'sunset', src: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&q=80&w=1000', label: 'Sunset' },
   { id: 'forest', src: 'https://images.unsplash.com/photo-1425913397330-cf8af2ff40a1?auto=format&fit=crop&q=80&w=1000', label: 'Forest' }
];

export default function ImagePanel({ currentMonth, themeId, onThemeChange }) {
   const currentTheme = themes.find(t => t.id === themeId) || themes[0];

   const handleNextTheme = () => {
      const idx = themes.findIndex(t => t.id === themeId);
      const nextIdx = (idx + 1) % themes.length;
      onThemeChange(themes[nextIdx].id);
   };

   return (
      <div className="image-panel" onClick={handleNextTheme} title="Click to change theme">
         <img
            src={currentTheme.src}
            alt={`${currentTheme.label} calendar visual`}
            className="hero-image"
         />
         <div className="image-overlay">
            <div className="month-display">
               <span className="year-text">{formatYear(currentMonth)}</span>
               <h1 className="month-text">{formatMonth(currentMonth).toUpperCase()}</h1>
            </div>
            <div className="theme-indicator">
               {themes.map((t) => (
                  <div
                     key={t.id}
                     className={`theme-dot ${t.id === themeId ? 'active' : ''}`}
                  />
               ))}
            </div>
         </div>
         <div className="spiral-bind">
            {Array.from({ length: 14 }).map((_, i) => (
               <div key={i} className="coil" />
            ))}
         </div>
      </div>
   );
}
