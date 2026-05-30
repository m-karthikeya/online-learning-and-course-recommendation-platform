const mongoose = require('mongoose');
const CourseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  tags: [{ type: String }], // e.g., ['React', 'JavaScript', 'Frontend']
  imageUrl: { type: String }
});
module.exports = mongoose.model('Course', CourseSchema);