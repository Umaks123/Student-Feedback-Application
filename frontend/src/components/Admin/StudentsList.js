import React from 'react';
import API from '../../api/api';

export default function StudentsList({ students, refresh }) {
  const handleBlockToggle = async (id) => {
    await API.put(`/admin/students/${id}/block`);
    refresh();
  };

  const handleDelete = async (id) => {
    await API.delete(`/admin/students/${id}`);
    refresh();
  };

  return (
    <div>
      <h3>Students</h3>
      <table>
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Status</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.isBlocked ? 'Blocked' : 'Active'}</td>
              <td>
                <button onClick={() => handleBlockToggle(s._id)}>
                  {s.isBlocked ? 'Unblock' : 'Block'}
                </button>
                <button onClick={() => handleDelete(s._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}