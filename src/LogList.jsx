/**
 * LogList.jsx - Component for Displaying Reading Logs
 * 
* Props received:
 * - logs: Array of reading log objects from parent component
 * - deleteLog: Callback function to delete a log
 */


function LogList({ logs, deleteLog }) {
  /*Extract username from first log*/
  const username = logs.length > 0 ? logs[0].username || 'Guest' : 'Guest';

  return (
    <div className="mt-4 flex-grow-1 d-flex flex-column mb-5">
      {/* Display username as heading */}
      <h5>{username} Reading logs</h5>
      <div style={{ flex: 1, minHeight: 0, overflowY: 'auto' }}>
        <ul className="list-group">
          {/* 
            CONDITIONAL RENDERING: Show message if no logs exist
            Syntax: condition && JSX_to_render
            - If logs.length === 0, show "No logs yet" message
            - Otherwise, render nothing (false doesn't render)
          */}
          {logs.length === 0 && (
            <li className="list-group-item text-muted">No logs yet.</li>
          )}
          {/* 
            ARRAY MAPPING: Convert array of logs to array of JSX elements
            .map() iterates over each log and returns a <li> for each.
            IMPORTANT: Each item must have unique 'key' prop for React's reconciliation.
            Why key? React uses keys to track which items have changed/been added/removed.
            Without proper keys, animation and state bugs can occur.
          */}
          {logs.map(log => (
            <li 
              key={log.id}                           // Unique identifier for this log
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              {/* Left side: Log details */}
              <div className="text-start">
                {/* Display reading time: "2h 30m" */}
                <div>{(log.hours || 0)}h {(log.minutes || 0)}m</div>
                {/* Display date in small grey text */}
                <small className="text-muted">{log.date}</small>
              </div>
              {/* Right side: Delete button */}
              <div>
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => deleteLog(log.id)}              // Call deleteLog with log ID
                  aria-label={`Delete log ${log.id}`}           // Accessibility label
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default LogList;
