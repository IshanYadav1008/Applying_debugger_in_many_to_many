const express = require('express');
const app     = express();
const db      = require('./db')
const PORT    = process.env.PORT || 3000

const bodyParser = require('body-parser');
app.use(bodyParser.json());  // req.body

const studentRoutes = require('./routes/studentRoutes');
app.use('/student', studentRoutes);

const courseRoutes  = require('./routes/courseRoutes');
app.use('/course', courseRoutes);

const enrollmentRoutes = require('./routes/enrollmentRoutes');
app.use('/enrollment', enrollmentRoutes);

app.listen(3000, () => {
    console.log('Listening on port 3000');
})