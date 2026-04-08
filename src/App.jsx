import './App.css'
import { useState } from 'react';
import AutoFocusInputs from './AutoFocusInputs';
import MessagesList from './MessagesList';
import Product from './Product';
import ColorList from './ColorList';

function App() {
  const [users] = useState([
    { id: 1, name: 'Soumya', isAdmin: true },
    { id: 2, name: 'Satya', isAdmin: false },
    { id: 3, name: 'Raunak', isAdmin: true },
    { id: 4, name: 'Rohit', isAdmin: false },
    { id: 5, name: 'Pratyush', isAdmin: true },
  ]);

  const [showAdminsOnly, setShowAdminsOnly] = useState(false);

  const displayedUsers = showAdminsOnly ? users.filter(user => user.isAdmin) : users;

  return (
    <>
    <h2 className="title">React Pratice Day 2</h2>
    <br/>
    <h3 className='name'>Enter your name</h3>
      <AutoFocusInputs />
      <br/>
      <h4 className="details">Click here to view user/admin details</h4>
      <button className="toggle-btn" onClick={() => setShowAdminsOnly(!showAdminsOnly)}>
        {showAdminsOnly ? 'ADMINS' : 'USERS'}
      </button>
      <ul className="user-list">
        {displayedUsers.map(user => (
          <li key={user.id}>
            {user.name} - {user.isAdmin ? 'Admin' : 'User'}
          </li>
        ))}
      </ul>
      <br/>
      <MessagesList />
      <Product name="Product Name" price={999} />      <ColorList />    </>
  )
}

export default App