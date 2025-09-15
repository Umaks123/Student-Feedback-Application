import React, { useState } from 'react';

export default function FeedbackEdit({ feedback, onSave, onCancel }) {
  const [form, setForm] = useState({
    rating: feedback.rating,
    message: feedback.message,
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...feedback, ...form });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="rating"
        type="number"
        min="1"
        max="5"
        value={form.rating}
        onChange={handleChange}
        required
      />
      <textarea
        name="message"
        value={form.message}
        onChange={handleChange}
        required
      />
      <button type="submit">Save</button>
      <button type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
}