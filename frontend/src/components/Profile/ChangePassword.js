import React, { useState } from 'react';
import API from '../../api/api';

export default function ChangePassword() {
  const [form, setForm] = useState({ currentPassword: '', newPassword: '' });
  const [msg, setMsg] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/user/change-password', form);
      setMsg('Password updated!');
    } catch (err) {
      setMsg(err.response?.data?.message || 'Error');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="currentPassword" type="password" placeholder="Current Password" value={form.currentPassword} onChange={handleChange} required />
      <input name="newPassword" type="password" placeholder="New Password" value={form.newPassword} onChange={handleChange} required />
      <button type="submit">Change Password</button>
      {msg && <div>{msg}</div>}
    </form>
  );
}