import React, { useEffect, useState } from 'react';
import API from '../../api/api';
import StudentsList from './StudentsList';
import CoursesManager from './CoursesManager';
import FeedbackAnalytics from './FeedbackAnalytics';

export default function AdminDashboard() {
  const [stats, setStats] = useState({});
  const [students, setStudents] = useState([]);
  const [trends, setTrends] = useState([]);
  const [courses, setCourses] = useState([]);

  const refresh = () => {
    API.get('/admin/dashboard').then(res => setStats(res.data));
    API.get('/admin/students').then(res => setStudents(res.data));
    API.get('/admin/feedbacks/trends').then(res => {
      setTrends(res.data.trends);
      setCourses(res.data.courses);
    });
  };

  useEffect(() => { refresh(); }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div>Total Feedback: {stats.feedbackCount}</div>
      <div>Total Students: {stats.studentCount}</div>
      <StudentsList students={students} refresh={refresh} />
      <CoursesManager />
      <FeedbackAnalytics trends={trends} courses={courses || []} />
    </div>
  );
}