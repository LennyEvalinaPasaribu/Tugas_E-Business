import React from 'react';
import UserList from './components/UserList';
import UserListWithCleanup from './components/UserListWithCleanup';
import UserListWithHook from './components/UserListWithHook';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>JSONPlaceholder Users Demo</h1>
      </header>
      
      <main className="App-main">
        <section className="component-section">
          <h2>Basic Implementation</h2>
          <UserList />
        </section>

        <section className="component-section">
          <h2>With Cleanup Function</h2>
          <UserListWithCleanup />
        </section>

        <section className="component-section">
          <h2>With Custom Hook</h2>
          <UserListWithHook />
        </section>
      </main>
    </div>
  );
}

export default App;