import express from 'express';
import {
  createString,
  getAllStrings,
  getStringByHash,
  deleteStringByHash,
} from '../controllers/string.controller.js';

const router = express.Router();

router.post('/', createString);
router.get('/', getAllStrings);
router.get('/:hash', getStringByHash);
router.delete('/:hash', deleteStringByHash);

export default router;
