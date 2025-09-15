import React, { useEffect, useState } from 'react';
import API from '../api/api';
import FeedbackForm from '../components/Feedback/FeedbackForm';
import FeedbackList from '../components/Feedback/FeedbackList';

export default function Feedback() {
  const [courses, setCourses] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    API.get('/courses').then(res => setCourses(res.data));
    loadFeedbacks();
  }, []);

  const loadFeedbacks = () => {
    API.get('/feedback/my').then(res => setFeedbacks(res.data));
  };

  const handleSubmit = async (data) => {
    await API.post('/feedback', data);
    loadFeedbacks();
  };

  const handleDelete = async (id) => {
    await API.delete(`/feedback/${id}`);
    loadFeedbacks();
  };

  return (
    <div>
      <FeedbackForm onSubmit={handleSubmit} courses={courses} />
      <FeedbackList feedbacks={feedbacks} onDelete={handleDelete} onEdit={() => {}} />
    </div>
  );
}