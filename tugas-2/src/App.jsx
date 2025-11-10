import React, { useState } from 'react';
import BasicUseEffect from './components/BasicUseEffect';
import TimerComponent from './components/TimerComponent';
import DataFetchingComponent from './components/DataFetchingComponent';
import WindowEventComponent from './components/WindowEventComponent';
import './App.css';

function App() {
  const [currentExample, setCurrentExample] = useState('basic');

  const renderExample = () => {
    switch (currentExample) {
      case 'basic':
        return <BasicUseEffect />;
      case 'timer':
        return <TimerComponent />;
      case 'data':
        return <DataFetchingComponent />;
      case 'window':
        return <WindowEventComponent />;
      default:
        return <BasicUseEffect />;
    }
  };

  return (
    <div className="App">
      <nav style={{
        backgroundColor: '#2c3e50',
        padding: '15px',
        marginBottom: '20px'
      }}>
        <h1 style={{ 
          color: 'white', 
          margin: '0 0 15px 0',
          textAlign: 'center'
        }}>
          React useEffect Examples
        </h1>
        
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '10px',
          flexWrap: 'wrap'
        }}>
          {[
            { key: 'basic', label: 'Basic useEffect' },
            { key: 'timer', label: 'Timer with Cleanup' },
            { key: 'data', label: 'Data Fetching' },
            { key: 'window', label: 'Window Events' }
          ].map(example => (
            <button
              key={example.key}
              onClick={() => setCurrentExample(example.key)}
              style={{
                padding: '10px 15px',
                backgroundColor: currentExample === example.key ? '#e74c3c' : '#34495e',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              {example.label}
            </button>
          ))}
        </div>
      </nav>

      <main>
        {renderExample()}
      </main>

      <footer style={{
        marginTop: '40px',
        padding: '20px',
        textAlign: 'center',
        color: '#7f8c8d',
        borderTop: '1px solid #ecf0f1'
      }}>
        <p>Open browser console to see useEffect logs</p>
      </footer>
    </div>
  );
}

export default App;