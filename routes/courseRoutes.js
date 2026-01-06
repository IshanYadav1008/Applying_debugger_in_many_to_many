const express  = require ('express'); 
const router   = express.Router();
const Course   = require('./../models/Course');

router.post('/', async (req, res) => {

  try{
      const data         = req.body 
      const savedCourse  = new Course(data);
      const response     = await savedCourse.save();
      console.log('data saved');
      res.status(200).json(response)
  }
  catch(err) {
      console.log(err);
      res.status(500).json({error: 'Internal Server Error'})
  }
})

module.exports = router;