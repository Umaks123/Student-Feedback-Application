import React from 'react';

export default function FeedbackAnalytics({ trends, courses }) {
  return (
    <div>
      <h3>Feedback Trends</h3>
      <table>
        <thead>
          <tr>
            <th>Course</th>
            <th>Average Rating</th>
            <th>Feedback Count</th>
          </tr>
        </thead>
        <tbody>
          {trends.map(trend => {
            const course = courses.find(c => c._id === trend._id);
            return (
              <tr key={trend._id}>
                <td>{course ? course.name : trend._id}</td>
                <td>{trend.avgRating.toFixed(2)}</td>
                <td>{trend.count}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}