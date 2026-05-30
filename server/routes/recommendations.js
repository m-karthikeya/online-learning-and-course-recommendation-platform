const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');
const Course = require('../models/Course');

// @route   GET /api/recommendations
// @desc    Get personalized courses based on user interests
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const userInterests = user.interests; 
    
    const enrolledIds = user.enrolledCourses.map(c => c.courseId);

    const recommended = await Course.find({
      _id: { $nin: enrolledIds },
      category: { $in: userInterests }
    });

    res.json(recommended);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET /api/recommendations/enrolled
// @desc    Get user's enrolled courses with progress
router.get('/enrolled', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('enrolledCourses.courseId');
    res.json(user.enrolledCourses);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/recommendations/enroll
// @desc    Enroll a user in a course
router.post('/enroll', auth, async (req, res) => {
  try {
    const { courseId } = req.body;
    const user = await User.findById(req.user.id);

    if (user.enrolledCourses.some(c => c.courseId.toString() === courseId)) {
      return res.status(400).json({ msg: 'Already enrolled in this course' });
    }

    user.enrolledCourses.push({ courseId, progress: 0 });
    await user.save();

    res.json({ msg: 'Successfully enrolled!' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT /api/recommendations/progress
// @desc    Update course progress
router.put('/progress', auth, async (req, res) => {
  try {
    const { courseId, progress } = req.body;
    const user = await User.findById(req.user.id);

    const courseIndex = user.enrolledCourses.findIndex(c => c.courseId.toString() === courseId);
    
    if (courseIndex !== -1) {
      user.enrolledCourses[courseIndex].progress = progress;
      await user.save();
      res.json({ msg: 'Progress updated!' });
    } else {
      res.status(400).json({ msg: 'Not enrolled in this course' });
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;