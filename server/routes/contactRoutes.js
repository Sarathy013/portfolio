import express from 'express';
import {
  createContact,
  getContacts,
  deleteContact,
} from '../controllers/contactController.js';
import { contactValidation, validate } from '../middleware/validate.js';

const router = express.Router();

// Public
router.post('/', contactValidation, validate, createContact);

// Admin
router.get('/', getContacts);
router.delete('/:id', deleteContact);

export default router;
