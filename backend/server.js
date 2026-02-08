require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

let useInMemory = false;

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/lead_gen')
  .then(() => {
    console.log('MongoDB connected');
    useInMemory = false;
  })
  .catch(err => {
    console.log('MongoDB connection error:', err);
    console.log('Using in-memory storage instead');
    useInMemory = true;
  });

app.use((req, res, next) => {
  req.useInMemory = useInMemory;
  next();
});

const leadsRoutes = require('./routes/leads');
const authRoutes = require('./routes/auth');

app.use('/api/leads', leadsRoutes);
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Lead Generation API' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

server.on('error', (error) => {
  console.error('Server error:', error);
  process.exit(1);
});

process.on('uncaughtException', (error) => {
  console.error('Uncaught exception:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled rejection at:', promise, 'reason:', reason);
  process.exit(1);
});
