const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req,res) => {
  //Write your code here
  return res.status(300).json({message: "Yet to be implemented"});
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
module.exports.general = public_users;
