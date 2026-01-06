const express    = require ('express'); 
const router     = express.Router();
const Enrollment = require('./../models/Enrollment');

// ENROLL STUDENT IN COURSE
router.post('/', async (req, res) => {
    try {
      const enrollment = new Enrollment(req.body);
      const saved = await enrollment.save();
      res.status(201).json(saved);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  
  // GET ALL COURSES OF A STUDENT
  router.get('/student/:studentId', async (req, res) => {

    // debugger

    // console.log('params = ', req.params);
    // console.log('studentId = ', req.params.studentId);
    
    const enrollments = await Enrollment.find({
      student: req.params.studentId
    }).populate('course');

    // console.log('enrollments = ', enrollments);

    res.json(enrollments);
  });
  
  // GET ALL STUDENTS OF A COURSE
  router.get('/course/:courseId', async (req, res) => {
    const enrollments = await Enrollment.find({
      course: req.params.courseId
    }).populate('student');
  
    res.json(enrollments);
  });
  
  module.exports = router;