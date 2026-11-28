const express = require('express');
const jwt = require('jsonwebtoken');
let books = require("./booksdb.js");
const regd_users = express.Router();

let users = [];

// Check whether a username already exists.
const isValid = (username) => {
  // Return true if the username is already registered.
  return users.some((user) => user.username === username);
};

// Check whether the username and password match a registered user.
const authenticatedUser = (username, password) => {
  // Return true if both username and password match.
  return users.some(
    (user) => user.username === username && user.password === password
  );
};

// Only registered users can login.
regd_users.post("/login", (req, res) => {
  // Get username and password from the request body.
  const { username, password } = req.body;

  // Check that both fields were provided.
  if (!username || !password) {
    return res.status(400).json({
      message: "Username and password are required"
    });
  }

  // Check whether the user credentials are valid.
  if (!authenticatedUser(username, password)) {
    return res.status(401).json({
      message: "Invalid username or password"
    });
  }

  // Create a JWT token for the authenticated user.
  const token = jwt.sign(
    { username: username },
    "fingerprint_customer",
    { expiresIn: "1h" }
  );

  // Return the successful login response.
  return res.status(200).json({
    message: "Login successful",
    token: token
  });
});

// Add a book review.
regd_users.put("/auth/review/:isbn", (req, res) => {
  // Get the ISBN and review from the request.
  const isbn = req.params.isbn;
  const review = req.body.review;

  // Check whether the requested book exists.
  if (!books[isbn]) {
    return res.status(404).json({
      message: "Book not found"
    });
  }

  // Check whether a review was provided.
  if (!review) {
    return res.status(400).json({
      message: "Review is required"
    });
  }

  // Get the authenticated username from the JWT middleware.
  const username = req.user.username;

  // Add or update the user's review.
  books[isbn].reviews[username] = review;

  // Return a successful response.
  return res.status(200).json({
    message: "Review added successfully"
  });
});

// Delete a book review.
regd_users.delete("/auth/review/:isbn", (req, res) => {
    // Get the ISBN from the URL parameter.
    const isbn = req.params.isbn;
  
    // Check whether the requested book exists.
    if (!books[isbn]) {
      return res.status(404).json({
        message: "Book not found"
      });
    }
  
    // Get the username from the verified JWT token.
    const username = req.user.username;
  
    // Check whether this user has a review for the book.
    if (!Object.prototype.hasOwnProperty.call(books[isbn].reviews, username)) {
      return res.status(404).json({
        message: "Review not found"
      });
    }
  
    // Delete the authenticated user's review.
    delete books[isbn].reviews[username];
  
    // Return a successful deletion response.
    return res.status(200).json({
      message: "Review deleted successfully"
    });
  });

module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;