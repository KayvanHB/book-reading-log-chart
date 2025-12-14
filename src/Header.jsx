// Uses user context from App.jsx to display user info
/*
 * Header.jsx - Application Header Component
 */


import React from 'react';
import { useUser } from './App';
function Header() {
  const { user, setUser } = useUser();
  return (
    <div className="mb-4 text-center">
      <h2
        className="px-4 py-2 rounded-4 text-white shadow d-inline-block"
        style={{
          background: "linear-gradient(90deg, #f59e42 0%, #fbbf24 100%)"
        }}
      >
        <i className="bi bi-book"></i> Book Reading Tracker
      </h2>
      {user?.email && (
        <div className="text-secondary small pt-2" style={{fontWeight: 500}}>
          <i className="bi bi-person-circle me-1" style={{fontSize: '1.1em', verticalAlign: 'middle'}}></i>
          {user.email}
        </div>
      )}
    </div>
  );
}


export default Header;
