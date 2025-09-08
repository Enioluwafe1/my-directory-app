import React, { useState, useEffect } from 'react';
import Header from './components/Header/Header';
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('members');
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [members, setMembers] = useState([
    { id: 1, name: 'John Doe', role: 'Team Lead', email: 'john@example.com', phone: '+1234567890', isFirstTimer: false, joinDate: '2023-01-15' },
    { id: 2, name: 'Jane Smith', role: 'Developer', email: 'jane@example.com', phone: '+1234567891', isFirstTimer: true, joinDate: '2024-08-20' },
    { id: 3, name: 'Bob Johnson', role: 'Designer', email: 'bob@example.com', phone: '+1234567892', isFirstTimer: false, joinDate: '2023-06-10' }
  ]);

  return (
    <>
      <div className="App">
        <Header
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          isNavOpen={isNavOpen} 
          setIsNavOpen={setIsNavOpen} 
        />
      </div>
    </>
  )
}

export default App
