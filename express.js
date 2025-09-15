import express from 'express';
import bodyParser from 'body-parser';

const __dirname = import.meta.dirname;
const app = express();
const urlEncoderParser = bodyParser.urlencoded({ extended: false });

app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/pages/home.html');
});

// user
// app.get('/userPage', (req, res) => {
//     res.sendFile(__dirname + '/pages/user.html');
// });

// In-memory users
let users = []

// GET all users
app.get('/getUsers', (req, res) => {
  res.json(users)
})

// POST: add user
app.post('/postUser', urlEncoderParser, (req, res) => {
  const { firstName, lastName, userId } = req.body
  if (!firstName || !lastName || !userId) {
    return res.status(400).send('Missing fields')
  }

  // duplicate check
  if (users.some(u => u.userid === userId)) {
    return res.status(409).send('User ID already exists')
  }

  const user = {
    userid: userId,
    firstname: firstName,
    lastname: lastName
  }
  users.push(user)
  console.log('Added user:', user)
  return res.status(201).json(user)
})

// PUT: update user by userId
app.put('/putUser/:id', urlEncoderParser, (req, res) => {
  const id = req.params.id
  const idx = users.findIndex(u => u.userid === id)
  if (idx === -1) return res.status(404).send('User not found')

  const { firstName, lastName } = req.body
  if (!firstName || !lastName) {
    return res.status(400).send('Missing fields')
  }

  users[idx] = {
    userid: id,
    firstname: firstName,
    lastname: lastName
  }
  console.log('Updated user:', users[idx])
  return res.json(users[idx])
})

// DELETE: remove user by userId
app.delete('/deleteUser/:id', (req, res) => {
  const id = req.params.id
  const idx = users.findIndex(u => u.userid === id)
  if (idx === -1) return res.status(404).send('User not found')

  const removed = users.splice(idx, 1)[0]
  console.log('Deleted user:', removed)
  return res.json(removed)
})

// student
app.get('/studentForm', (req, res) => {
    res.sendFile(__dirname + '/pages/student.html');
})

let students = []

// GET all students
app.get('/getStudents', (req, res) => {
  res.json(students)
})

// POST: add student
app.post('/postStudent', urlEncoderParser, (req, res) => {
  const { firstName, lastName, studentNumber, course } = req.body
  if (!firstName || !lastName || !studentNumber || !course) {
    return res.status(400).send('Missing fields')
  }

  // duplicate check (backend-level)
  if (students.some(s => s.studentnumber === studentNumber)) {
    return res.status(409).send('Student Number already exists')
  }

  const student = {
    studentnumber: studentNumber,
    firstname: firstName,
    lastname: lastName,
    course: course
  }
  students.push(student)
  console.log('Added student:', student)
  return res.status(201).json(student)
})

// PUT: update student by studentNumber
app.put('/putStudent/:number', urlEncoderParser, (req, res) => {
  const number = req.params.number
  const idx = students.findIndex(s => s.studentnumber === number)
  if (idx === -1) return res.status(404).send('Student not found')

  const { firstName, lastName, course } = req.body
  if (!firstName || !lastName || !course) return res.status(400).send('Missing fields')

  students[idx] = {
    studentnumber: number,
    firstname: firstName,
    lastname: lastName,
    course: course
  }
  console.log('Updated student:', students[idx])
  return res.json(students[idx])
})

// DELETE: remove student by studentNumber
app.delete('/deleteStudent/:number', (req, res) => {
  const number = req.params.number
  const idx = students.findIndex(s => s.studentnumber === number)
  if (idx === -1) return res.status(404).send('Student not found')

  const removed = students.splice(idx, 1)[0]
  console.log('Deleted student:', removed)
  return res.json(removed)
})

// admin
app.get('/adminForm', (req, res) => {
    res.sendFile(__dirname + '/pages/admin.html');
})

app.get('/getAdmins', (req, res) => {
    res.json(admins)
})

let admins = []

app.post('/postAdmin', urlEncoderParser, (req, res) => {
    var response = {
        firstname: req.body.firstName,
        lastname: req.body.lastName,
        adminid: req.body.adminId,
        department: req.body.department,
    }
    admins.push(response)
    console.log("Added admin:", response),
    res.end(`Admin Added: ${JSON.stringify(response)}`);
})

app.put('/putAdmin/:id', urlEncoderParser, (req, res) => {
  const id = req.params.id
  const index = admins.findIndex(a => a.adminid === id)

  if (index !== -1) {
    admins[index] = {
      firstname: req.body.firstName,
      lastname: req.body.lastName,
      adminid: id,
      department: req.body.department,
    }
    console.log("Updated Admin:", admins[index])
    res.end(`Admin Updated: ${JSON.stringify(admins[index])}`)
  } else {
    res.status(404).send("Admin not found")
  }
})

// DELETE: Remove admin by adminid
app.delete('/deleteAdmin/:id', (req, res) => {
  const id = req.params.id
  const index = admins.findIndex(a => a.adminid === id)

  if (index !== -1) {
    const removed = admins.splice(index, 1)
    console.log("Deleted Admin:", removed[0])
    res.end(`Admin Deleted: ${JSON.stringify(removed[0])}`)
  } else {
    res.status(404).send("Admin not found")
  }
})

const server = app.listen(5000, () => {
    const host = server.address().address;
    const port = server.address().port;
    console.log(`Server running at http://${host}:${port}`);
})