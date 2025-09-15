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
app.get('/userPage', (req, res) => {
    res.sendFile(__dirname + '/pages/user.html');
});

app.get('/getUser', (req, res) => {
    var response = {
        firstName: req.query.firstName,
        lastName: req.query.lastName,
    }

    console.log("Response is ", response);
    res.end(`Received Data: ${JSON.stringify(response)}`);
})

// student
app.get('/studentForm', (req, res) => {
    res.sendFile(__dirname + '/pages/student.html');
})

app.get('/getStudent', (req, res) => {
    var response = {
        firstname: req.query.firstName,
        lastname: req.query.lastName,
        studentnumber: req.query.studentNumber,
        section: req.query.section,
    }

    console.log("Response is ", response),
    res.end(`Student Info: ${JSON.stringify(response)}`);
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