import React, { useEffect, useState } from 'react';

function WindowEventComponent() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  });
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollPosition, setScrollPosition] = useState(0);

  // Event listener untuk window resize
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    window.addEventListener('resize', handleResize);
    
    // Cleanup: remove event listener
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Event listener untuk mouse movement
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Event listener untuk scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div style={{ 
      padding: '20px', 
      fontFamily: 'Arial',
      minHeight: '150vh' // Untuk demo scroll
    }}>
      <h1>Window Events with useEffect</h1>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px',
        margin: '20px 0'
      }}>
        <div style={{
          padding: '15px',
          backgroundColor: '#3498db',
          color: 'white',
          borderRadius: '8px'
        }}>
          <h3>Window Size</h3>
          <p>Width: {windowSize.width}px</p>
          <p>Height: {windowSize.height}px</p>
        </div>

        <div style={{
          padding: '15px',
          backgroundColor: '#2ecc71',
          color: 'white',
          borderRadius: '8px'
        }}>
          <h3>Mouse Position</h3>
          <p>X: {mousePosition.x}px</p>
          <p>Y: {mousePosition.y}px</p>
        </div>

        <div style={{
          padding: '15px',
          backgroundColor: '#e74c3c',
          color: 'white',
          borderRadius: '8px'
        }}>
          <h3>Scroll Position</h3>
          <p>Scroll Y: {scrollPosition}px</p>
        </div>
      </div>

      <div style={{
        marginTop: '50px',
        padding: '20px',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px'
      }}>
        <h3>Try This:</h3>
        <ul>
          <li>Resize browser window</li>
          <li>Move mouse around</li>
          <li>Scroll up and down</li>
        </ul>
        <p>Watch the values update in real-time!</p>
      </div>
    </div>
  );
}

export default WindowEventComponent;