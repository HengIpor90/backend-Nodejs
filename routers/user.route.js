import express from 'express';
import UserController from '../controllers/user.controller.js';
import multer from 'multer';
const router = express.Router();
const upload = multer({ dest: 'uploads/' });
// ប្រើ upload.single មុននឹងទៅដល់ controller
router.post('/register', upload.single('profileImage'), UserController.registerUser);

export default router;