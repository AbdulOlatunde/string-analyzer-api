import express from 'express';
import {
  createString,
  getString,
  getStrings,
  filterByNaturalLanguage,
  deleteString,
} from '../controllers/string.controller.js';

const router = express.Router();
router.post('/', createString);
router.get('/', getStrings);
router.get('/filter-by-natural-language', filterByNaturalLanguage);
router.get('/:string_value', getString);
router.delete('/:string_value', deleteString);

export default router;
