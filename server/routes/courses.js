const express = require('express');
const router = express.Router();
const Course = require('../models/Course');

// @route   GET /api/courses
// @desc    Get all courses
// @access  Public
router.get('/', async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/courses
// @desc    Add a new course (Useful for populating your DB)
// @access  Public (Keeping it public just for easy project setup)
router.post('/', async (req, res) => {
  const { title, description, category, tags, imageUrl } = req.body;

  try {
    const newCourse = new Course({
      title,
      description,
      category,
      tags,
      imageUrl
    });

    const course = await newCourse.save();
    res.json(course);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;