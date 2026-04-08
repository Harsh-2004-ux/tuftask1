import React from 'react';
import './NotesSection.css';

export default function NotesSection({ noteText, onNoteChange, selection }) {
   let subtitle = 'General Notes';
   if (selection.start) {
      if (selection.end) {
         subtitle = 'Notes for Selected Range';
      } else {
         subtitle = 'Notes for Selected Date';
      }
   }

   return (
      <div className="notes-section">
         <div className="notes-header">
            <h3 className="notes-title">Notes</h3>
            <span className="notes-subtitle">{subtitle}</span>
         </div>
         <div className="notebook-paper">
            <textarea
               className="notes-textarea"
               value={noteText}
               onChange={(e) => onNoteChange(e.target.value)}
               placeholder="Jot down memos or tasks here..."
               spellCheck="false"
            />
            {/* Decorative lines to mimic notebook paper */}
            <div className="lines">
               {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="line" />
               ))}
            </div>
         </div>
      </div>
   );
}
