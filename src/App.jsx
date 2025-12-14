/**
 * App.jsx - Main Application Component
 * 
 * This is the root component of the Reading Log application.
 * It manages the main state and handles all CRUD operations (Create, Read, Update, Delete) 
 * for reading logs stored in Firebase Realtime Database.
 * 
 * - Manage application state (date, hours, minutes, logs)
 * - Handle adding and deleting logs
 * - Render child components and pass props 
 */


// Import React, routing, app components, Firebase, and styles
import React, {createContext, useContext, useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './Header';
import SaveLogForm from './SaveLogForm';
import LogList from './LogList';
import Navigation from './Navigation';
import BookReadingChart from './BookReadingChart';
import Login from './Login';
import './App.css';
// Firebase imports for Realtime Database operations
import { rdb } from './firebase';
import { ref, push, onValue, remove, get } from 'firebase/database';

// UserContext: provides global user state to all components
export const UserContext = createContext(null);
export function useUser() {
  return useContext(UserContext);
}

function App() {
  // ===== STATE MANAGEMENT =====
  // Form input states
  const [date, setDate] = useState('2025-12-03');           // Selected date for the log entry
  const [hours, setHours] = useState(0);                    // Hours read
  const [minutes, setMinutes] = useState(30);               // Minutes read

  // Data states that we store data from database
  const [logs, setLogs] = useState([]);                     // Array of all reading logs from database

  // User context state
  const [user, setUser] = useState(null);
  const [loginError, setLoginError] = useState("");

  /*
   * EFFECT HOOK: Initialize real-time database listener
   * Runs ONCE when component mounts (empty dependency array).
   * Sets up a real-time listener that fetches logs from Firebase and subscribes to updates.
   */
  useEffect(() => {
    if (!user) {
      setLogs([]);
      return;
    }
    // Create reference to the 'readingLogs' path in database
    const logsRef = ref(rdb, 'readingLogs');
    // Subscribe to real-time updates
    const unsub = onValue(logsRef, (snapshot) => {
      if (snapshot.exists()) {
        // Convert Firebase data to array and filter by userId
        const data = snapshot.val();
        const items = Object.keys(data)
          .map(key => ({
            id: key,
            ...data[key]
          }))
          .filter(item => String(item.userId) === String(user.uid))  // Only show current user's logs
          .sort((a, b) => new Date(b.date) - new Date(a.date));
        setLogs(items);
      } else {
        setLogs([]);
      }
    }, (err) => {
      console.error('Realtime DB error', err);
    });
    return () => unsub();
  }, [user]);

  // Custom login handler: check email and password in DB (myusers)
  const handleLogin = async ({ email, password }) => {
    const usersRef = ref(rdb, 'myusers');
    const snapshot = await get(usersRef);
    if (snapshot.exists()) {
      const users = snapshot.val();
      // Find user with matching email and password
      const userId = Object.keys(users).find(
        (key) =>
          String(users[key].email).toLowerCase() === String(email).toLowerCase() &&
          String(users[key].password) === String(password)//not a good method to save password with plain text and compare it like this. For simplicity we use this method.
      );
      if (userId) {
        setUser({
          uid: userId,
          username: users[userId].username,
          email: users[userId].email
        });
        setLoginError("");
      } else {
        setLoginError("Incorrect email or password.");
      }
    }
  };

  /**
   * HANDLER: Add a new reading log
   * 
   * Creates a new log entry with current form values and sends it to Firebase.
   * Uses the push() method which:
   * - Generates a unique auto-increment ID
   * - Writes data to database in one operation
   * Note: Database listens to changes automatically (onValue in useEffect),
   * so UI updates immediately after push succeeds.
   */
  const addLog = async () => {
   
    // Create data object for the new log entry
    const newLog = {
      userId: user.uid,                           // Associate log with user
      username: user.username,                    // Store username for display
      hours,                                      // Reading hours
      minutes,                                    // Reading minutes
      date,                                       // Selected date
      createdAt: new Date().toISOString()        // Timestamp when log was created
    };
    
    try {
      // Push new log to database and get reference with generated ID
      const newRef = await push(ref(rdb, 'readingLogs'), newLog);
      console.log('Pushed RTDB key:', newRef.key);
      
      // Reset form to default values for next entry
      setHours(0);
      setMinutes(0);
    } catch (err) {
      console.error('Error pushing log to RTDB', err);
    }
  };

  /**
   * HANDLER: Delete a reading log
   * Removes a log entry from the database using its ID.
   * The remove() function deletes the data at the specified path.
   * 
   * {string} id - The unique ID of the log to delete (Firebase-generated)
   * 
   * Note: Database listener automatically updates UI after deletion.
   */
  const deleteLog = async (id) => {
    try {
      // Remove the log at the specified database path
      await remove(ref(rdb, `readingLogs/${id}`));
      // Success - UI updates automatically via onValue listener
    } catch (err) {
      console.error('Error deleting log', err);
    }
  };

  /**
   * JSX RENDER
   * 
   * Component hierarchy:
   * - Header: Display app title
   * - SaveLogForm: Form to input new reading log
   * - LogList: Display all logs
   * - Navigation: Bottom navigation bar
   * 
   * Props passed to child components for data flow (top-down):
   * - SaveLogForm receives: form state, setState functions, and addLog handler
   * - LogList receives: logs data and deleteLog handler
   */
  // Conditional rendering: show login if not logged in, else show main app
  return (
    <UserContext.Provider value={{ user, setUser }}>
      { !user ? (
        <Login onLogin={handleLogin} loginError={loginError} />
      ) : (
        <>
          <Header />
          <div id="main-content" className="container mt-4">
            <Routes>
              {/* Main log page: add and list logs */}
              <Route path="/" element={
                <>
                  <SaveLogForm date={date} setDate={setDate} hours={hours} setHours={setHours} minutes={minutes} setMinutes={setMinutes} addLog={addLog} />
                  <LogList date={date} logs={logs} deleteLog={deleteLog} />
                </>
              } />
              {/* Chart/statistics page */}
              <Route path="/chart" element={<BookReadingChart logs={logs} />} />
            </Routes>
          </div>
          <Navigation />
        </>
      )}
    </UserContext.Provider>
  );
}

export default App;