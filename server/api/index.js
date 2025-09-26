import express from 'express';
import cors from 'cors';
import { googleSheetsRouter } from '../routes/googleSheets.js';
import { whatsappRouter } from '../routes/whatsapp.js';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/sheets', googleSheetsRouter);
app.use('/api/whatsapp', whatsappRouter);

// Health check for serverless entry
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Serverless handler is running' });
});

// Error handling
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ success: false, error: err?.message || 'Internal server error' });
});

// 404
app.use('*', (req, res) => {
  res.status(404).json({ success: false, error: 'Route not found' });
});

export default (req, res) => app(req, res);


