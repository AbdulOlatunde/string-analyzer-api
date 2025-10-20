# String Analyzer API
A RESTful API built with Node.js, Express.js, and MongoDB that analyzes strings and stores their computed properties.

## Features
For each analyzed string, the API computes and stores:
- length: Number of characters in the string
- is_palindrome: Boolean indicating if the string reads the same forwards and backwards (case-insensitive)
- unique_characters: Number of distinct characters in the string
- word_count: Number of words separated by whitespace
- sha256_hash: Unique SHA-256 hash of the string
- character_frequency_map: Object mapping each character to its frequency

## API Endpoints

### 1. Create / Analyze String
POST /api/strings

Request Body:
{
  "value": "string to analyze"
}

Responses:
- 201 Created: Successfully analyzed and stored the string
- 409 Conflict: String already exists
- 400 Bad Request: Missing "value" field
- 422 Unprocessable Entity: Invalid data type (not a string)

### 2. Get a Specific String
GET /api/strings/{string_value}

Retrieves the stored properties of a specific string.
- 404 Not Found: If the string is not found

### 3. Get All Strings (with Filters)
GET /api/strings

Query Parameters (optional):
- is_palindrome: boolean
- min_length: integer
- max_length: integer
- word_count: integer
- contains_character: string (single character)

Example:
GET /api/strings?is_palindrome=true&min_length=5

### 4. Natural Language Filtering
GET /api/strings/filter-by-natural-language?query=your+query+here

Example Queries:
- all single word palindromic strings
- strings longer than 10 characters
- strings containing the letter z

---

### 5. Delete a String
DELETE /api/strings/{string_value}

Deletes a string and its stored data.

## Dependencies

express 
mongoose
dotenv
morgan 
cors
crypto
nodemon 

## Setup Instructions

1. Clone the Repository
git clone 
cd string-analyzer-api

2. Install Dependencies
npm install

3. Configure Environment Variables
Create a .env file in the root directory and add:
PORT=3000
MONGO_URI=mongodb+srv://olatundeabdullah21:Olatunde23@cluster0.sjoaszq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0

4. Start the Development Server
npm run dev

Server will start at:
http://localhost:3000

---

## Testing the API

Use Postman, Insomnia, or cURL to test the endpoints.

For example (POST request):
POST http://localhost:3000/api/strings
Body (JSON):
{
  "value": "madam"
}
## Running in Production
npm start



