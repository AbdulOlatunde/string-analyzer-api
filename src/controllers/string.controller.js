import StringModel from '../models/string.model.js';
import { analyzeString } from '../utils/string.utils.js';

export const createString = async (req, res) => {
  try {
    const { value } = req.body;

    if (!value) {
      return res.status(400).json({ error: 'Missing "value" field' });
    }

    if (typeof value !== 'string') {
      return res.status(422).json({ error: '"value" must be a string' });
    }

    const properties = analyzeString(value);

    const existing = await StringModel.findOne({ 'properties.sha256_hash': properties.sha256_hash });
    if (existing) {
      return res.status(409).json({ error: 'String already exists' });
    }

    const newString = await StringModel.create({ value, properties });

    return res.status(201).json(newString);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

// Get all strings
export const getAllStrings = async (req, res) => {
  try {
    const strings = await StringModel.find().sort({ created_at: -1 });
    res.json(strings);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Get one by hash
export const getStringByHash = async (req, res) => {
  try {
    const { hash } = req.params;
    const stringDoc = await StringModel.findOne({ 'properties.sha256_hash': hash });

    if (!stringDoc) return res.status(404).json({ error: 'String not found' });

    res.json(stringDoc);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Delete by hash
export const deleteStringByHash = async (req, res) => {
  try {
    const { hash } = req.params;
    const deleted = await StringModel.findOneAndDelete({ 'properties.sha256_hash': hash });

    if (!deleted) return res.status(404).json({ error: 'String not found' });

    res.json({ message: 'String deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};
