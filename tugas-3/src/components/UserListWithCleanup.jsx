import React, { useState, useEffect } from 'react';

const UserListWithCleanup = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    let controller = new AbortController();
    const signal = controller.signal;

    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch('https://jsonplaceholder.typicode.com/users', {
          signal
        });
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Simulate slower network for demo purposes
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        if (isMounted) {
          setUsers(data);
        }
      } catch (err) {
        if (err.name !== 'AbortError' && isMounted) {
          setError(err.message);
          console.error('Error fetching users:', err);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchUsers();

    // Cleanup function
    return () => {
      isMounted = false;
      controller.abort();
    };
  }, []);

  if (loading) {
    return (
      <div className="loading">
        <h3>Loading users with cleanup protection...</h3>
        <p>This component includes cleanup to prevent memory leaks</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error">
        <h3>Error Loading Users</h3>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div>
      <div style={{ 
        marginBottom: '1rem', 
        color: '#666',
        padding: '1rem',
        backgroundColor: '#e8f4fd',
        borderRadius: '8px',
        border: '1px solid #b6e0fe'
      }}>
        <strong>Feature:</strong> This component includes cleanup function and AbortController to prevent memory leaks
      </div>
      
      <div style={{ marginBottom: '1rem', color: '#666' }}>
        Showing {users.length} users
      </div>
      
      <div className="user-grid">
        {users.map(user => (
          <div key={user.id} className="user-card">
            <h3>{user.name}</h3>
            <p>👤 Username: {user.username}</p>
            <p>📧 {user.email}</p>
            <p>📱 {user.phone}</p>
            
            <div className="user-info">
              <p><strong>Company:</strong> {user.company.name}</p>
              <p><strong>Catchphrase:</strong> "{user.company.catchPhrase}"</p>
              <p><strong>Address:</strong> {user.address.suite}, {user.address.street}, {user.address.city}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserListWithCleanup;