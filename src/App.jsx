import React, { useState, useEffect } from 'react';
import Header from './components/Header/Header';
import MembersPage from './components/MembersPage/MembersPage';
import FirstTimersPage from './components/FirstTimersPage/FirstTimersPage';
import ActivitiesPage from './components/ActivitiesPage/ActivitiesPage';
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('members');
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [members, setMembers] = useState([
    { id: 1, name: 'John Doe', role: 'Team Lead', email: 'john@example.com', phone: '+1234567890', isFirstTimer: false, joinDate: '2023-01-15' },
    { id: 2, name: 'Jane Smith', role: 'Developer', email: 'jane@example.com', phone: '+1234567891', isFirstTimer: true, joinDate: '2024-08-20' },
    { id: 3, name: 'Bob Johnson', role: 'Designer', email: 'bob@example.com', phone: '+1234567892', isFirstTimer: false, joinDate: '2023-06-10' }
  ]);
  const [activities, setActivities] = useState([
    { id: 1, title: 'Weekly Team Meeting', date: '2024-08-25', time: '10:00 AM', description: 'Regular weekly standup meeting to discuss progress and blockers.', type: 'weekly' },
    { id: 2, title: 'Project Launch', date: '2024-09-01', time: '2:00 PM', description: 'Official launch of our new project with all stakeholders.', type: 'future' },
    { id: 3, title: 'Training Session', date: '2024-08-18', time: '9:00 AM', description: 'Technical training session on new technologies.', type: 'weekly' }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [editingItem, setEditingItem] = useState(null);

  const openModal = (type, item = null) => {
    setModalType(type);
    setEditingItem(item);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingItem(null);
    setModalType('');
  };

    const handleDeleteMember = (id) => {
    setMembers(members.filter(m => m.id !== id))};

     const handleDeleteActivity = (id) => {
    setActivities(activities.filter(a => a.id !== id));
  };

  return (
    <>
      <div className="App">
        <Header
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          isNavOpen={isNavOpen} 
          setIsNavOpen={setIsNavOpen} 
        />
        <main className="main-content"> 
          {activeTab === 'members' && (
            <MembersPage 
              members={members} 
              onAddMember={() => openModal('member')} 
              onEditMember={(member) => openModal('member', member)}
              onDeleteMember={handleDeleteMember}
            />
        )}
          {activeTab === 'first-timers' && (
            <FirstTimersPage 
              members={members.filter(m => m.isFirstTimer)} 
              onEditMember={(member) => openModal('member', member)}
              onDeleteMember={handleDeleteMember}
            />
        )}
          {activeTab === 'activities' && (
            <ActivitiesPage 
              activities={activities} 
              onAddActivity={() => openModal('activity')} 
              onEditActivity={(activity) => openModal('activity', activity)}
              onDeleteActivity={handleDeleteActivity}
            />
        )}

        </main>
      </div>
    </>
  )
}

export default App
