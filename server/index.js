import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { googleSheetsRouter } from './routes/googleSheets.js';
import { whatsappRouter } from './routes/whatsapp.js';

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000', 'http://localhost:5000'],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/sheets', googleSheetsRouter);
app.use('/api/whatsapp', whatsappRouter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ 
    success: false, 
    error: err.message || 'Internal server error' 
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    success: false, 
    error: 'Route not found' 
  });
});

// Export handler for serverless/edge environments (Vercel)
export default (req, res) => app(req, res);

