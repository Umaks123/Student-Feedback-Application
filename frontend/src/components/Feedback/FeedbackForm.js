import React, { useState, useEffect } from 'react';
import API from '../../api/api';

export default function FeedbackForm({ onSubmit, courses }) {
  const [form, setForm] = useState({ course: '', rating: 5, message: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSubmit(form);
    setForm({ course: '', rating: 5, message: '' });
  };

  return (
    <form onSubmit={handleSubmit}>
      <select name="course" value={form.course} onChange={handleChange} required>
        <option value="">Select course</option>
        {courses.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
      </select>
      <input name="rating" type="number" min="1" max="5" value={form.rating} onChange={handleChange} required />
      <textarea name="message" value={form.message} onChange={handleChange} placeholder="Your feedback" required />
      <button type="submit">Submit Feedback</button>
    </form>
  );
}