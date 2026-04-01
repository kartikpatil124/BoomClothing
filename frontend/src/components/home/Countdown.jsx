import { useState, useEffect } from 'react';

const Countdown = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        Days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        Hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        Minutes: Math.floor((difference / 1000 / 60) % 60),
        Seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearTimeout(timer);
  });

  const timerComponents = Object.keys(timeLeft).map((interval) => {
    return (
      <div key={interval} className="flex flex-col items-center">
        <span className="text-3xl md:text-5xl font-bold font-sans tracking-tighter w-12 md:w-20 text-center text-brand-950">
          {timeLeft[interval].toString().padStart(2, '0')}
        </span>
        <span className="text-[10px] md:text-xs uppercase tracking-widest text-brand-500 font-medium">{interval}</span>
      </div>
    );
  });

  return (
    <div className="flex gap-4 md:gap-8 justify-center items-center">
      {timerComponents.length ? timerComponents : <span className="text-xl">Drop is live!</span>}
    </div>
  );
};
export default Countdown;
