import 'dotenv/config';
import path from 'path';
import express from 'express';
import cors from 'cors';

import connectDB from './config/db.js';

import authRoutes from './routes/authRoutes.js';
import patientRoutes from './routes/patientRoutes.js';
import doctorRoutes from './routes/doctorRoutes.js';
import appointmentRoutes from './routes/appointmentRoutes.js';
import departmentRoutes from './routes/departmentRoutes.js';
import medicalRecordRoutes from './routes/medicalRecordRoutes.js';
import staffDeskRoutes from './routes/staffDeskRoutes.js';

import { errorHandler } from './middleware/errorHandler.js';

connectDB();

const app = express();

/* =========================
   CORS CONFIGURATION
========================= */

const allowedOrigins = [
  'http://localhost:5173',
  'https://hospital-management-frontend-cdck-77a6h04yo.vercel.app',
];

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests without an origin
      // (Postman, server-to-server requests, etc.)
      if (!origin) {
        return callback(null, true);
      }

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(
        new Error(`CORS blocked for origin: ${origin}`)
      );
    },
    credentials: true,
  })
);

/* Handle preflight requests */
app.options('*', cors());

/* =========================
   MIDDLEWARE
========================= */

app.use(express.json());

app.use(
  '/uploads',
  express.static(path.join(process.cwd(), 'uploads'))
);

/* =========================
   API ROUTES
========================= */

app.use('/api/auth', authRoutes);

app.use('/api/patients', patientRoutes);

app.use('/api/doctors', doctorRoutes);

app.use('/api/appointments', appointmentRoutes);

app.use('/api/departments', departmentRoutes);

app.use('/api/medical-records', medicalRecordRoutes);

app.use('/api/staff-desk', staffDeskRoutes);

/* =========================
   HEALTH CHECK
========================= */

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Hospital Management API is running',
  });
});

/* =========================
   ERROR HANDLER
========================= */

app.use(errorHandler);

/* =========================
   START SERVER
========================= */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});