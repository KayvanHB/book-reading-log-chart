/**
 * BookReadingChart.jsx - Chart for displaying reading hours per day for a selected month
 *
 * Props:
 *   logs: Array of reading log objects (from Firebase, passed from App.jsx)
 *
 * Features:
 * - Month navigation (prev/next)
 * - Aggregates logs by day for the selected month
 * - Displays a vertical bar chart (days on y-axis, hours on x-axis)
 * - Shows hours at the end of each bar
 */

import React, { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

//These are helper functions and we we keep them outside the component to avoid re-creation on each render.
/******************************************************************************************************** */
// Returns the number of days in a given month/year
function getDaysInMonth(year, month) { return new Date(year, month, 0).getDate(); }

// Aggregates logs by day for the given year/month, returns array for chart
function aggregateLogsByDay(logs, year, month) {
  const daysInMonth = getDaysInMonth(year, month);

  const dayMap = {};
  for (let i = 1; i <= daysInMonth; i++) {
    dayMap[i] = 0;
  }
  logs.forEach((log) => {
    if (!log.date) return;
    const d = new Date(log.date);
    if (d.getFullYear() === year && d.getMonth() + 1 === month) {
      const day = d.getDate();
      // Convert to float hours (hours + minutes/60)
      const hours = (Number(log.hours) || 0) + (Number(log.minutes) || 0) / 60;
      dayMap[day] += hours;
    }
  });
  // Return array for recharts. It prepares data to be used by Recharts.
  const result = [];
  for (let i = 1; i <= daysInMonth; i++) {
    result.push({
      day: i.toString(),
      hours: +dayMap[i].toFixed(1),// it shown only two decimal points
    });
  }
  return result;
}
/******************************************************************************************************** */

/*
 * BookReadingChart - Displays a vertical bar chart of reading hours per day
 */
function BookReadingChart({ logs }) {
  // State for selected year and month
  const [year, setYear] = useState(2025);
  const [month, setMonth] = useState(12); // 1-based (1=Jan, 12=Dec)
  // Aggregate logs for the selected month
  const data = aggregateLogsByDay(logs || [], year, month);

  // Month names for display
  const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];

  // Handlers for navigating months
  function handlePrev() {
    if (month === 1) {
      setYear((y) => y - 1);
      setMonth(12);
    } else {
      setMonth((m) => m - 1);
    }
  }

  function handleNext() {
    if (month === 12) {
      setYear((y) => y + 1);
      setMonth(1);
    } else {
      setMonth((m) => m + 1);
    }
  }

  // Render chart UI
  return (
    <div className="container-fluid min-vh-100 flex-column justify-content-center align-items-center pb-5">
      <div className="bg-white rounded-4 shadow p-3 w-100">
        {/* Month navigation and chart header */}
        <div className="d-flex align-items-center justify-content-center mb-4 gap-3">
          <button
            className="btn btn-light"
            onClick={handlePrev}
            aria-label="Previous Month"
          >
            <i className="bi bi-chevron-left"></i>
          </button>
          <div className="text-center mb-0">
            <h2 className="mb-0">
              {monthNames[month - 1]} {year}
            </h2>
            <div
              className="fw-semibold text-secondary"
              style={{ fontSize: "1.1rem" }}
            >
              Reading Hours
            </div>
          </div>
          <button
            className="btn btn-light"
            onClick={handleNext}
            aria-label="Next Month"
          >
            <i className="bi bi-chevron-right"></i>
          </button>
        </div>
        {/* Chart itself */}
        <ResponsiveContainer width="100%" height={800}>
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 16, right: 24, left: 4, bottom: 16 }}
            barCategoryGap={10}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" allowDecimals={true} />
            <YAxis type="category" dataKey="day" width={40} interval={0} />
            <Tooltip />
            <Bar
              dataKey="hours"
              name="Hours"
              fill="#ef4444" // Tailwind red-500
              radius={[0, 8, 8, 0]}
              label={{
                position: "right",
                fill: "#6c757d",
                fontWeight: 400,
                fontSize: 12,
                formatter: (value) => value.toFixed(2),
              }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default BookReadingChart;
