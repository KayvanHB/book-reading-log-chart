/**
 * SaveLogForm.jsx - Form Component for Adding Reading Logs
 * 
 * Every input field's value comes from parent component state,
 * and changes are sent back via setState functions.
 * 
 * - Display form inputs for date, hours, and minutes
 * - Handle user input changes
 * - Trigger addLog callback when submit button is clicked
 * 
 * Props received:
 * - date, hours, minutes: Current form values
 * - setDate, setHours, setMinutes: Functions to update parent state
 * - addLog: Callback function to handle form submission
 */


function SaveLogForm({ date, setDate, hours, setHours, minutes, setMinutes, addLog }) {
  /**
   * EVENT HANDLERS
   * onChange events trigger state updates in parent component.
   * This creates a "controlled component" pattern.
   */
  
  return (
    <div className="card p-3 mb-4">
      <h5>Log Reading Session</h5>
      <div className="row mb-2 g-2 align-items-center">
        {/* Date Input */}
        <div className="col-md-4">
          <div className="d-flex align-items-center">
            <label htmlFor="date" className="mb-0 me-2" style={{ minWidth: 70,  textAlign: 'left' }}>Date:</label>
            <input
              id="date"
              type="date"
              className="form-control form-control-sm flex-grow-1"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              style={{ minWidth: 0 }}
            />
          </div>
        </div>
        {/* Hours Input */}
        <div className="col-md-4">
          <div className="d-flex align-items-center">
            <label htmlFor="hours" className="mb-0 me-2" style={{ minWidth: 70,  textAlign: 'left' }}>Hours:</label>
            <input
              id="hours"
              type="number"
              className="form-control form-control-sm flex-grow-1"
              value={hours}
              onChange={(e) => setHours(Number(e.target.value))}
              style={{ minWidth: 0 }}
            />
          </div>
        </div>
        {/* Minutes Input */}
        <div className="col-md-4">
          <div className="d-flex align-items-center">
            <label htmlFor="minutes" className="mb-0 me-2" style={{ minWidth: 70,  textAlign: 'left' }}>Minutes:</label>
            <input
              id="minutes"
              type="number"
              className="form-control form-control-sm flex-grow-1"
              value={minutes}
              onChange={(e) => setMinutes(Number(e.target.value))}
              style={{ minWidth: 0 }}
            />
          </div>
        </div>
      </div>
      
      {/* Submit Button */}
      <button 
        className="btn btn-primary" 
        onClick={addLog}
      >
        + Add Log
      </button>
      {/* 
        Explanation: onClick calls addLog function from parent (App.jsx)
        which validates data, creates `newlog`, and saves it to app state.
      */}
    </div>
  );
}

export default SaveLogForm;
