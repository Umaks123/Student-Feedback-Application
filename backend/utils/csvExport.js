exports.exportToCSV = (feedbacks) => {
  // Simple in-memory CSV export
  let csv = 'Student,Course,Rating,Message,CreatedAt\n';
  feedbacks.forEach(fb => {
    csv += `"${fb.student.name}","${fb.course.name}",${fb.rating},"${fb.message}","${fb.createdAt}"\n`;
  });
  return csv;
};