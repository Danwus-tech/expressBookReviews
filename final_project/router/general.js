const axios = require('axios');
const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


// Register a new user.
public_users.post("/register", (req, res) => {
    // Get the username and password from the request body.
    const { username, password } = req.body;

    // Check that both fields were provided.
    if (!username || !password) {
      return res.status(400).json({
        message: "Username and password are required"
      });
    }

    // Check whether the username is already registered.
    if (isValid(username)) {
      return res.status(409).json({
        message: "Username already exists"
      });
    }

    // Add the new user to the registered users array.
    users.push({
      username: username,
      password: password
    });

    // Return a successful registration response.
    return res.status(201).json({
      message: "User registered successfully"
    });
  });

// Get the book list available in the shop
public_users.get('/', function (req, res) {
    // Return all books in the books database.
    return res.status(200).json(books);
  });

// Get book details based on ISBN
public_users.get('/isbn/:isbn', function (req, res) {
    // Get the ISBN from the URL parameter.
    const isbn = req.params.isbn;

    // Return the book matching the requested ISBN.
    return res.status(200).json(books[isbn]);
  });
// Get book details based on author
public_users.get('/author/:author', function (req, res) {
    // Get the author from the URL parameter.
    const author = req.params.author;

    // Create an object to store books written by the requested author.
    const result = {};

    // Search through all books in the database.
    for (const isbn in books) {
      // Check whether the book's author matches the requested author.
      if (books[isbn].author === author) {
        // Add the matching book to the result.
        result[isbn] = books[isbn];
      }
    }

    // Return all books written by the requested author.
    return res.status(200).json(result);
  });

// Get all books based on title
public_users.get('/title/:title', function (req, res) {
    // Get the title from the URL parameter.
    const title = req.params.title;

    // Create an object to store books matching the requested title.
    const result = {};

    // Search through all books in the database.
    for (const isbn in books) {
      // Check whether the book title matches the requested title.
      if (books[isbn].title === title) {
        // Add the matching book to the result.
        result[isbn] = books[isbn];
      }
    }

    // Return all books matching the requested title.
    return res.status(200).json(result);
  });

  // Get book review
public_users.get('/review/:isbn', function (req, res) {
    // Get the ISBN from the URL parameter.
    const isbn = req.params.isbn;

    // Check whether the requested book exists.
    if (!books[isbn]) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    // Return the reviews for the requested book.
    return res.status(200).json(books[isbn].reviews);
  });

  // ============================================
// ASYNCHRONOUS BOOK RETRIEVAL USING AXIOS
// ============================================

// Get all books using Axios and async/await.
public_users.get('/asyncbooks', async (req, res) => {
    try {
      // Request all books from the existing public endpoint.
      const response = await axios.get('http://localhost:5000/');

      // Return the retrieved books.
      return res.status(200).json(response.data);
    } catch (error) {
      // Handle errors during the Axios request.
      return res.status(500).json({
        message: "Unable to retrieve books",
        error: error.message
      });
    }
  });

  // Get a book by ISBN using Axios and async/await.
  public_users.get('/asyncisbn/:isbn', async (req, res) => {
    try {
      // Get the ISBN from the URL parameter.
      const isbn = encodeURIComponent(req.params.isbn);

      // Request the book from the existing ISBN endpoint.
      const response = await axios.get(
        `http://localhost:5000/isbn/${isbn}`
      );

      // Return the retrieved book.
      return res.status(200).json(response.data);
    } catch (error) {
      // Handle errors during the Axios request.
      return res.status(500).json({
        message: "Unable to retrieve book by ISBN",
        error: error.message
      });
    }
  });

  // Get books by author using Axios and async/await.
  public_users.get('/asyncauthor/:author', async (req, res) => {
    try {
      // Encode the author name for use in the URL.
      const author = encodeURIComponent(req.params.author);

      // Request books from the existing author endpoint.
      const response = await axios.get(
        `http://localhost:5000/author/${author}`
      );

      // Return the retrieved books.
      return res.status(200).json(response.data);
    } catch (error) {
      // Handle errors during the Axios request.
      return res.status(500).json({
        message: "Unable to retrieve books by author",
        error: error.message
      });
    }
  });

  // Get books by title using Axios and async/await.
  public_users.get('/asynctitle/:title', async (req, res) => {
    try {
      // Encode the title for use in the URL.
      const title = encodeURIComponent(req.params.title);

      // Request books from the existing title endpoint.
      const response = await axios.get(
        `http://localhost:5000/title/${title}`
      );

      // Return the retrieved books.
      return res.status(200).json(response.data);
    } catch (error) {
      // Handle errors during the Axios request.
      return res.status(500).json({
        message: "Unable to retrieve books by title",
        error: error.message
      });
    }
  });
module.exports.general = public_users;
