// Uses user context from App.jsx for sign out
/*
 Navigation.jsx - Bottom Navigation Component
*/

import { Link, useNavigate } from 'react-router-dom';
import React from 'react';
import { useUser } from './App';

function Navigation() {
  const { user, setUser } = useUser();
  const navigate = useNavigate();

  const handleSignOut = () => {
    setUser(null);
    navigate('/');
  };

  return (
    <div className="navigation-bar d-flex justify-content-around">
      {/* Log Time Button */}
      <Link to="/" className="btn pb-2" aria-label="Log Time">
        <i className="bi bi-pencil-square fs-1" aria-hidden="true"></i>
      </Link>
      {/* Statistics Button */}
      <Link to="/chart" className="btn" aria-label="Statistics">
        <i className="bi bi-bar-chart fs-1" aria-hidden="true"></i>
      </Link>
      {/* Sign Out Button */}
      <button className="btn pb-2" aria-label="Sign Out" onClick={handleSignOut}>
        <i className="bi bi-box-arrow-right fs-1" aria-hidden="true"></i>
      </button>
    </div>
  );
}

export default Navigation;