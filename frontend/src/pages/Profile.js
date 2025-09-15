import React, { useState } from 'react';
import ProfileView from '../components/Profile/ProfileView';
import ProfileEdit from '../components/Profile/ProfileEdit';
import ChangePassword from '../components/Profile/ChangePassword';

export default function Profile() {
  const [editing, setEditing] = useState(false);

  return (
    <div>
      {editing ? <ProfileEdit onUpdate={() => setEditing(false)} /> : <ProfileView />}
      <button onClick={() => setEditing(e => !e)}>{editing ? 'Cancel' : 'Edit Profile'}</button>
      <ChangePassword />
    </div>
  );
}