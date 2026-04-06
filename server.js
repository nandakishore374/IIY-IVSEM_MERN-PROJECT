const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const Student = require('./models/Student');
const Book = require('./models/Book');
const Issue = require('./models/Issue');
const Request = require('./models/Request');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/library')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));


// --- Auth Routes ---
app.post('/api/auth/register', async (req, res) => {
  try {
    const { user, pass, mobile } = req.body;
    if (!user || !pass || !mobile) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    const student = new Student({ user, pass, mobile });
    await student.save();
    res.json({ message: 'Student registered successfully' });
  } catch (error) {
    console.error('Registration Error:', error);
    if (error.code === 11000) {
      return res.status(400).json({ error: 'Username already exists' });
    }
    res.status(500).json({ error: 'Server error registering student' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const { user, pass, role } = req.body;
  
  if (role === 'admin') {
    if (user === 'PRAVALIKA' && pass === '123456') {
      return res.json({ success: true, role: 'admin', user });
    } else {
      return res.status(401).json({ error: 'Invalid admin credentials' });
    }
  } else {
    try {
      const student = await Student.findOne({ user, pass });
      if (student) {
        return res.json({ success: true, role: 'student', user });
      } else {
        return res.status(401).json({ error: 'Invalid student credentials' });
      }
    } catch (error) {
      res.status(500).json({ error: 'Server error logging in' });
    }
  }
});

// --- Student Routes ---
app.get('/api/students', async (req, res) => {
  try {
    const students = await Student.find({}, { pass: 0 }); // exclude passwords
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: 'Failed to get students' });
  }
});

// --- Book Routes ---
app.get('/api/books', async (req, res) => {
  try {
    const books = await Book.find();
    // Return array of strings to keep it simple, or full objects.
    // Currently frontend expects array of strings from localStorage.
    res.json(books.map(b => b.title));
  } catch (err) {
    res.status(500).json({ error: 'Failed to get books' });
  }
});

app.post('/api/books', async (req, res) => {
  try {
    const { book } = req.body;
    const newBook = new Book({ title: book });
    await newBook.save();
    res.json({ message: 'Book added' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to add book' });
  }
});

app.delete('/api/books/:title', async (req, res) => {
  try {
    await Book.findOneAndDelete({ title: req.params.title });
    res.json({ message: 'Book deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete book' });
  }
});

// --- Issue Routes ---
app.get('/api/issued', async (req, res) => {
  try {
    const issued = await Issue.find();
    res.json(issued);
  } catch (err) {
    res.status(500).json({ error: 'Failed to get issued books' });
  }
});

app.post('/api/issued', async (req, res) => {
  try {
    const { student, book } = req.body;
    const issue = new Issue({ student, book });
    await issue.save();
    res.json({ message: 'Book issued' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to issue book' });
  }
});

app.delete('/api/issued/:id', async (req, res) => {
  try {
    await Issue.findByIdAndDelete(req.params.id);
    res.json({ message: 'Book returned' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to return book' });
  }
});

// --- Request Routes ---
app.get('/api/requests', async (req, res) => {
  try {
    const requests = await Request.find();
    res.json(requests);
  } catch (err) {
    res.status(500).json({ error: 'Failed to get requests' });
  }
});

app.post('/api/requests', async (req, res) => {
  try {
    const { student, book } = req.body;
    const request = new Request({ student, book });
    await request.save();
    res.json({ message: 'Request submitted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to submit request' });
  }
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
