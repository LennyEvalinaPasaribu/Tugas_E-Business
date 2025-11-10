import React from 'react';
import useUsers from '../hooks/useUsers';

const UserListWithHook = () => {
  const { users, loading, error } = useUsers();

  if (loading) {
    return (
      <div className="loading">
        <h3>Loading users with custom hook...</h3>
        <p>Using reusable useUsers custom hook</p>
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
        backgroundColor: '#f0f8f0',
        borderRadius: '8px',
        border: '1px solid #c8e6c9'
      }}>
        <strong>Feature:</strong> This component uses a custom hook for reusable data fetching logic
      </div>
      
      <div style={{ marginBottom: '1rem', color: '#666' }}>
        Showing {users.length} users
      </div>
      
      <div className="user-grid">
        {users.map(user => (
          <div key={user.id} className="user-card">
            <h3>{user.name}</h3>
            <p>👤 {user.username}</p>
            <p>📧 {user.email}</p>
            <p>📱 {user.phone}</p>
            <p>🌐 {user.website}</p>
            
            <div className="user-info">
              <p><strong>Company:</strong> {user.company.name}</p>
              <p><strong>Business:</strong> {user.company.bs}</p>
              <p><strong>City:</strong> {user.address.city}</p>
              <p><strong>Coordinates:</strong> {user.address.geo.lat}, {user.address.geo.lng}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserListWithHook;