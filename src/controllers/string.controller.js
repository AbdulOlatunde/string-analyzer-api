import StringModel from '../models/string.model.js';
import { analyzeString } from '../utils/string.utils.js';

export const createString = async (req, res) => {
  try {
    const { value } = req.body;

    if (value === undefined) {
      return res.status(400).json({ error: 'Missing "value" field' });
    }

    if (typeof value !== 'string') {
      return res.status(422).json({ error: '"value" must be a string' });
    }

    const properties = analyzeString(value);

    const existing = await StringModel.findOne({ 'properties.sha256_hash': properties.sha256_hash });
    if (existing) {
      return res.status(409).json({ error: 'String already exists in the system' });
    }

    const newString = await StringModel.create({ value, properties });

    return res.status(201).json({
      id: newString.properties.sha256_hash,
      value: newString.value,
      properties: newString.properties,
      created_at: newString.created_at,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
};

export const getString = async (req, res) => {
  try {
    const { string_value } = req.params;
    const stringDoc = await StringModel.findOne({ value: string_value });

    if (!stringDoc) {
      return res.status(404).json({ error: 'String does not exist in the system' });
    }

    return res.status(200).json({
      id: stringDoc.properties.sha256_hash,
      value: stringDoc.value,
      properties: stringDoc.properties,
      created_at: stringDoc.created_at,
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

export const getStrings = async (req, res) => {
  try {
    const { is_palindrome, min_length, max_length, word_count, contains_character } = req.query;

    const filter = {};

    if (is_palindrome !== undefined) {
      filter['properties.is_palindrome'] = is_palindrome === 'true';
    }

    if (min_length || max_length) {
      filter['properties.length'] = {};
      if (min_length) filter['properties.length'].$gte = parseInt(min_length);
      if (max_length) filter['properties.length'].$lte = parseInt(max_length);
    }

    if (word_count) {
      filter['properties.word_count'] = parseInt(word_count);
    }

    if (contains_character) {
      filter.value = { $regex: contains_character, $options: 'i' };
    }

    const strings = await StringModel.find(filter);

    return res.status(200).json({
      data: strings.map((s) => ({
        id: s.properties.sha256_hash,
        value: s.value,
        properties: s.properties,
        created_at: s.created_at,
      })),
      count: strings.length,
      filters_applied: req.query,
    });
  } catch (error) {
    res.status(400).json({ error: 'Invalid query parameter values or types' });
  }
};

export const filterByNaturalLanguage = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).json({ error: 'Query parameter is required' });

    const lower = query.toLowerCase();
    const parsedFilters = {};

    if (lower.includes('palindromic')) parsedFilters.is_palindrome = true;
    if (lower.includes('single word')) parsedFilters.word_count = 1;
    if (lower.includes('longer than')) {
      const num = parseInt(lower.match(/longer than (\d+)/)?.[1]);
      if (num) parsedFilters.min_length = num + 1;
    }
    if (lower.includes('containing the letter')) {
      const char = lower.match(/containing the letter (\w)/)?.[1];
      if (char) parsedFilters.contains_character = char;
    } else if (lower.includes('containing the letter z')) {
      parsedFilters.contains_character = 'z';
    }

    if (Object.keys(parsedFilters).length === 0) {
      return res.status(400).json({ error: 'Unable to parse natural language query' });
    }

    const reqMock = { query: parsedFilters };
    const filter = {};

    if (parsedFilters.is_palindrome !== undefined) {
      filter['properties.is_palindrome'] = parsedFilters.is_palindrome;
    }

    if (parsedFilters.min_length) {
      filter['properties.length'] = { $gte: parsedFilters.min_length };
    }

    if (parsedFilters.word_count) {
      filter['properties.word_count'] = parsedFilters.word_count;
    }

    if (parsedFilters.contains_character) {
      filter.value = { $regex: parsedFilters.contains_character, $options: 'i' };
    }

    const strings = await StringModel.find(filter);

    return res.status(200).json({
      data: strings,
      count: strings.length,
      interpreted_query: {
        original: query,
        parsed_filters: parsedFilters,
      },
    });
  } catch (error) {
    res.status(422).json({ error: 'Query parsed but resulted in conflicting filters' });
  }
};

export const deleteString = async (req, res) => {
  try {
    const { string_value } = req.params;
    const deleted = await StringModel.findOneAndDelete({ value: string_value });

    if (!deleted) {
      return res.status(404).json({ error: 'String does not exist in the system' });
    }

    return res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};
