import React, { useEffect, useState } from 'react';

function DataFetchingComponent() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userId, setUserId] = useState(1);

  // Fetch data ketika component mount atau userId berubah
  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/${userId}`
        );
        
        if (!response.ok) {
          throw new Error('Failed to fetch user data');
        }
        
        const userData = await response.json();
        setUsers(prevUsers => {
          // Cek apakah user sudah ada di array
          const exists = prevUsers.find(user => user.id === userData.id);
          if (exists) return prevUsers;
          return [...prevUsers, userData];
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [userId]); // Dependency: userId

  const loadNextUser = () => {
    if (userId < 10) {
      setUserId(userId + 1);
    }
  };

  const loadPreviousUser = () => {
    if (userId > 1) {
      setUserId(userId - 1);
    }
  };

  const clearUsers = () => {
    setUsers([]);
    setUserId(1);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Data Fetching with useEffect</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <button 
          onClick={loadPreviousUser}
          disabled={userId <= 1}
          style={{
            padding: '10px 15px',
            margin: '0 5px',
            backgroundColor: userId <= 1 ? '#bdc3c7' : '#3498db',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: userId <= 1 ? 'not-allowed' : 'pointer'
          }}
        >
          Previous User
        </button>
        
        <button 
          onClick={loadNextUser}
          disabled={userId >= 10}
          style={{
            padding: '10px 15px',
            margin: '0 5px',
            backgroundColor: userId >= 10 ? '#bdc3c7' : '#3498db',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: userId >= 10 ? 'not-allowed' : 'pointer'
          }}
        >
          Next User
        </button>
        
        <button 
          onClick={clearUsers}
          style={{
            padding: '10px 15px',
            margin: '0 5px',
            backgroundColor: '#e74c3c',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Clear All
        </button>
      </div>

      <p>Current User ID: {userId}</p>

      {loading && (
        <div style={{
          padding: '10px',
          backgroundColor: '#f39c12',
          color: 'white',
          borderRadius: '5px',
          margin: '10px 0'
        }}>
          Loading user data...
        </div>
      )}

      {error && (
        <div style={{
          padding: '10px',
          backgroundColor: '#e74c3c',
          color: 'white',
          borderRadius: '5px',
          margin: '10px 0'
        }}>
          Error: {error}
        </div>
      )}

      <div>
        <h2>Loaded Users ({users.length})</h2>
        {users.map(user => (
          <div 
            key={user.id}
            style={{
              border: '1px solid #ddd',
              padding: '15px',
              margin: '10px 0',
              borderRadius: '5px',
              backgroundColor: user.id === userId ? '#ecf0f1' : 'white'
            }}
          >
            <h3>{user.name}</h3>
            <p>Email: {user.email}</p>
            <p>Phone: {user.phone}</p>
            <p>Website: {user.website}</p>
            <p>Company: {user.company?.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DataFetchingComponent;