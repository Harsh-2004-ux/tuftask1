export const startOfMonth = (date) => new Date(date.getFullYear(), date.getMonth(), 1);
export const endOfMonth = (date) => new Date(date.getFullYear(), date.getMonth() + 1, 0);
export const startOfWeek = (date) => {
   const d = new Date(date);
   const day = d.getDay();
   const diff = d.getDate() - day + (day === 0 ? -6 : 1);
   return new Date(d.setDate(diff));
};
export const endOfWeek = (date) => {
   const d = new Date(date);
   const day = d.getDay();
   const diff = d.getDate() + (day === 0 ? 0 : 7 - day);
   return new Date(d.setDate(diff));
};
export const addMonths = (date, months) => new Date(date.getFullYear(), date.getMonth() + months, date.getDate());
export const subMonths = (date, months) => addMonths(date, -months);
export const addDays = (date, days) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
export const isSameMonth = (d1, d2) => d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth();
export const isSameDay = (d1, d2) => d1 && d2 && d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth() && d1.getDate() === d2.getDate();
export const formatMonthYear = (date) => {
   return new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(date);
};
export const formatMonth = (date) => {
   return new Intl.DateTimeFormat('en-US', { month: 'long' }).format(date);
};
export const formatYear = (date) => {
   return new Intl.DateTimeFormat('en-US', { year: 'numeric' }).format(date);
};
export const isBefore = (date1, date2) => {
   const d1 = new Date(date1.getFullYear(), date1.getMonth(), date1.getDate());
   const d2 = new Date(date2.getFullYear(), date2.getMonth(), date2.getDate());
   return d1 < d2;
};
export const isAfter = (date1, date2) => {
   return isBefore(date2, date1);
};
export const isWithinInterval = (date, { start, end }) => {
   const d = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
   const s = new Date(start.getFullYear(), start.getMonth(), start.getDate()).getTime();
   const e = new Date(end.getFullYear(), end.getMonth(), end.getDate()).getTime();
   return d >= Math.min(s, e) && d <= Math.max(s, e);
};
