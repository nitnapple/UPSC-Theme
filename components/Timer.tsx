
import React from 'react';

interface TimerProps {
  timeLeft: number;
}

const Timer: React.FC<TimerProps> = ({ timeLeft }) => {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="flex justify-between items-center bg-nta-blue text-white p-4 rounded-t-lg">
      <h2 className="text-xl font-bold">Time Left</h2>
      <div className="text-2xl font-mono bg-white text-nta-blue px-3 py-1 rounded">
        <span>{String(minutes).padStart(2, '0')}</span>:
        <span>{String(seconds).padStart(2, '0')}</span>
      </div>
    </div>
  );
};

export default Timer;
