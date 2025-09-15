import React from 'react';

export default function FeedbackList({ feedbacks, onEdit, onDelete }) {
  if (!feedbacks.length) return <div>No feedback yet.</div>;
  return (
    <ul>
      {feedbacks.map(fb => (
        <li key={fb._id}>
          <div><b>Course:</b> {fb.course.name}</div>
          <div><b>Rating:</b> {fb.rating}</div>
          <div>{fb.message}</div>
          <button onClick={() => onEdit(fb)}>Edit</button>
          <button onClick={() => onDelete(fb._id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}