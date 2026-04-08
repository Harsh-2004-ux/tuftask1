import React, { useState, useEffect } from 'react';
import ImagePanel from './ImagePanel';
import CalendarGrid from './CalendarGrid';
import NotesSection from './NotesSection';
import { formatMonth, formatYear, isBefore } from '../utils/date';
import './WallCalendar.css';

export default function WallCalendar() {
   const [currentMonth, setCurrentMonth] = useState(new Date());

   // Selection can be a single day (start = end) or range
   const [selection, setSelection] = useState({ start: null, end: null });

   // Theme switcher state
   const [themeId, setThemeId] = useState('default');

   // Notes structure: general notes and date-bound notes
   const [notes, setNotes] = useState({
      general: '',
   });

   useEffect(() => {
      document.documentElement.setAttribute('data-theme', themeId);
   }, [themeId]);

   const handleDateClick = (date) => {
      if (!selection.start || (selection.start && selection.end)) {
         setSelection({ start: date, end: null });
      } else {
         if (isBefore(date, selection.start)) {
            setSelection({ start: date, end: selection.start });
         } else {
            setSelection({ ...selection, end: date });
         }
      }
   };

   const handleThemeChange = (newTheme) => {
      setThemeId(newTheme);
   };

   const selectedKey = selection.start
      ? selection.end
         ? `${selection.start.toISOString()}_${selection.end.toISOString()}`
         : `${selection.start.toISOString()}`
      : 'general';

   const currentNote = notes[selectedKey] || '';

   const handleNoteChange = (text) => {
      setNotes(prev => ({ ...prev, [selectedKey]: text }));
   };

   return (
      <div className="wall-calendar glass">
         <div className="calendar-layout">
            <div className="calendar-left">
               <ImagePanel
                  currentMonth={currentMonth}
                  themeId={themeId}
                  onThemeChange={handleThemeChange}
               />
            </div>
            <div className="calendar-right">
               <CalendarGrid
                  currentMonth={currentMonth}
                  setCurrentMonth={setCurrentMonth}
                  selection={selection}
                  onDateClick={handleDateClick}
               />
               <NotesSection
                  noteText={currentNote}
                  onNoteChange={handleNoteChange}
                  selection={selection}
               />
            </div>
         </div>
      </div>
   );
}
