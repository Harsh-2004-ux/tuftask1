import React from 'react';
import {
   startOfMonth, endOfMonth, startOfWeek, endOfWeek,
   addDays, subMonths, addMonths, isSameMonth,
   isSameDay, isWithinInterval, isBefore
} from '../utils/date';
import './CalendarGrid.css';

const ChevronLeft = () => (
   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="15 18 9 12 15 6"></polyline>
   </svg>
);

const ChevronRight = () => (
   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6"></polyline>
   </svg>
);

export default function CalendarGrid({ currentMonth, setCurrentMonth, selection, onDateClick }) {
   const monthStart = startOfMonth(currentMonth);
   const monthEnd = endOfMonth(currentMonth);
   const startDate = startOfWeek(monthStart);
   const endDate = endOfWeek(monthEnd);

   const daysList = [];
   let day = startDate;
   while (day <= endDate) {
      daysList.push(day);
      day = addDays(day, 1);
   }

   const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
   const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));

   const weekDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

   return (
      <div className="calendar-grid">
         <div className="calendar-header">
            <button className="nav-btn" onClick={prevMonth}>
               <ChevronLeft />
            </button>
            <div className="month-display-header">
               {new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(currentMonth)}
            </div>
            <button className="nav-btn" onClick={nextMonth}>
               <ChevronRight />
            </button>
         </div>

         <div className="week-days">
            {weekDays.map(d => (
               <div key={d} className={`day-name ${d === 'SAT' || d === 'SUN' ? 'weekend' : ''}`}>
                  {d}
               </div>
            ))}
         </div>

         <div className="days-grid">
            {daysList.map(d => {
               const isSelectedStart = isSameDay(d, selection.start);
               const isSelectedEnd = isSameDay(d, selection.end);
               const isBetween = selection.start && selection.end && isWithinInterval(d, selection) && !isSelectedStart && !isSelectedEnd;
               const isCurrentMonthDay = isSameMonth(d, monthStart);

               return (
                  <div
                     key={d.toISOString()}
                     className={`day-cell 
                ${!isCurrentMonthDay ? 'disabled' : ''}
                ${isSelectedStart ? 'selected start' : ''}
                ${isSelectedEnd ? 'selected end' : ''}
                ${isBetween ? 'between' : ''}
                ${isSameDay(d, new Date()) ? 'today' : ''}
              `}
                     onClick={() => isCurrentMonthDay && onDateClick(d)}
                  >
                     <span className="day-number">{d.getDate()}</span>
                  </div>
               );
            })}
         </div>
      </div>
   );
}
