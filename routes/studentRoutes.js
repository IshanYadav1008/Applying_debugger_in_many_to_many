const express  = require ('express'); 
const router   = express.Router();
const Student  = require('./../models/Student');

router.post('/', async (req, res) => {

    try{
        const data         = req.body 
        const savedStudent = new Student(data);
        const response     = await savedStudent.save();
        console.log('data saved');
        res.status(200).json(response)
    }
    catch(err) {
        console.log(err);
        res.status(500).json({error: 'Internal Server Error'})
    }
})

module.exports = router;