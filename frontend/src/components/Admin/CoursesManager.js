import React, { useState, useEffect } from 'react';
import API from '../../api/api';

export default function CoursesManager() {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({ name: '', description: '' });

  useEffect(() => {
    refreshCourses();
  }, []);

  const refreshCourses = () => {
    API.get('/courses').then(res => setCourses(res.data));
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post('/courses', form);
    setForm({ name: '', description: '' });
    refreshCourses();
  };

  const handleDelete = async (id) => {
    await API.delete(`/courses/${id}`);
    refreshCourses();
  };

  return (
    <div>
      <h3>Manage Courses</h3>
      <form onSubmit={handleSubmit}>
        <input name="name" value={form.name} onChange={handleChange} placeholder="Course Name" required />
        <input name="description" value={form.description} onChange={handleChange} placeholder="Description" />
        <button type="submit">Add Course</button>
      </form>
      <ul>
        {courses.map(c => (
          <li key={c._id}>
            {c.name} - {c.description}
            <button onClick={() => handleDelete(c._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}