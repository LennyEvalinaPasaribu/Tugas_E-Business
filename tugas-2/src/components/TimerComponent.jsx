import React, { useEffect, useState } from 'react';

function TimerComponent() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let intervalId = null;

    if (isRunning) {
      intervalId = setInterval(() => {
        setSeconds(prevSeconds => prevSeconds + 1);
      }, 1000);
    }

    // Cleanup function - penting untuk clear interval
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
        console.log('Interval cleared');
      }
    };
  }, [isRunning]); // Dependency: isRunning

  const startTimer = () => setIsRunning(true);
  const stopTimer = () => setIsRunning(false);
  const resetTimer = () => {
    setSeconds(0);
    setIsRunning(false);
  };

  const formatTime = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div style={{ 
      padding: '20px', 
      textAlign: 'center',
      fontFamily: 'Arial'
    }}>
      <h1>Timer with useEffect</h1>
      
      <div style={{
        fontSize: '48px',
        fontWeight: 'bold',
        margin: '20px 0',
        color: isRunning ? '#2ecc71' : '#e74c3c'
      }}>
        {formatTime(seconds)}
      </div>

      <div>
        <button 
          onClick={startTimer}
          disabled={isRunning}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            margin: '0 10px',
            backgroundColor: isRunning ? '#95a5a6' : '#2ecc71',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: isRunning ? 'not-allowed' : 'pointer'
          }}
        >
          Start
        </button>
        
        <button 
          onClick={stopTimer}
          disabled={!isRunning}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            margin: '0 10px',
            backgroundColor: !isRunning ? '#95a5a6' : '#e74c3c',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: !isRunning ? 'not-allowed' : 'pointer'
          }}
        >
          Stop
        </button>
        
        <button 
          onClick={resetTimer}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            margin: '0 10px',
            backgroundColor: '#3498db',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Reset
        </button>
      </div>

      <p style={{ marginTop: '20px', color: '#7f8c8d' }}>
        Status: {isRunning ? 'Running' : 'Stopped'}
      </p>
    </div>
  );
}

export default TimerComponent;