import React, { useState, useEffect } from 'react';
import API from '../../api/api';

export default function ProfileEdit({ onUpdate }) {
  const [form, setForm] = useState({ name: '', phone: '', dob: '', address: '', profilePic: '' });

  useEffect(() => {
    API.get('/user/profile').then(res => setForm(res.data));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.put('/user/profile', form);
    onUpdate();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={form.name} onChange={handleChange} />
      <input name="phone" value={form.phone} onChange={handleChange} />
      <input name="dob" type="date" value={form.dob?.substring(0,10)} onChange={handleChange} />
      <input name="address" value={form.address} onChange={handleChange} />
      {/* Profile pic upload can be added */}
      <button type="submit">Update Profile</button>
    </form>
  );
}