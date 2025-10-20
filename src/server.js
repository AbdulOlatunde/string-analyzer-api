import app from './app.js';
import connectDB from './config/db.js';

const PORT = process.env.PORT || 3000

// Connect to db
connectDB();

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
