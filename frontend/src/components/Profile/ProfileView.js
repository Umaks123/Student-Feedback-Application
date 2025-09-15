import React, { useEffect, useState } from 'react';
import API from '../../api/api';

export default function ProfileView() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    API.get('/user/profile').then(res => setProfile(res.data));
  }, []);

  if (!profile) return <div>Loading...</div>;
  return (
    <div>
      <img src={profile.profilePic || 'default-avatar.png'} alt="profile" width={100} />
      <div>Name: {profile.name}</div>
      <div>Email: {profile.email}</div>
      <div>Phone: {profile.phone}</div>
      <div>Date of Birth: {profile.dob ? profile.dob.substring(0, 10) : ''}</div>
      <div>Address: {profile.address}</div>
    </div>
  );
}