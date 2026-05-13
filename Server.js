import express from 'express';
import './config/database.js';
import userRoute from './routers/user.route.js';
import dotenv from 'dotenv';
dotenv.config();
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));

// DB Connection
app.use('/auth', userRoute);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
