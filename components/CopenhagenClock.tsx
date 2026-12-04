'use client';
import { useState, useEffect } from 'react';

export function CopenhagenClock() {
  const [time, setTime] = useState('00:00:00');
  
  useEffect(() => {
    const cf = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Copenhagen',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    
    const tick = () => setTime(cf.format(new Date()));
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);
  
  return <>{time}</>;
}
