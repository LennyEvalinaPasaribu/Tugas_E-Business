import React, { useEffect, useState } from 'react';

function BasicUseEffect() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');

  // useEffect tanpa dependencies - run setiap render
  useEffect(() => {
    console.log('Component rendered!');
  });

  // useEffect dengan empty array - run sekali saat mount
  useEffect(() => {
    console.log('Component mounted!');
    
    // Cleanup function
    return () => {
      console.log('Component will unmount!');
    };
  }, []);

  // useEffect dengan dependencies - run ketika count berubah
  useEffect(() => {
    console.log(`Count changed to: ${count}`);
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Basic useEffect Example</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <button 
          onClick={() => setCount(count + 1)}
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            marginRight: '10px'
          }}
        >
          Increment: {count}
        </button>
        
        <button 
          onClick={() => setCount(count - 1)}
          style={{
            padding: '10px 20px',
            fontSize: '16px'
          }}
        >
          Decrement
        </button>
      </div>

      <div>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          style={{
            padding: '10px',
            fontSize: '16px',
            width: '200px'
          }}
        />
        <p>Hello, {name || 'stranger'}!</p>
      </div>
    </div>
  );
}

export default BasicUseEffect;