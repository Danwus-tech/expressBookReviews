const express = require('express');
const jwt = require('jsonwebtoken');
const session = require('express-session');
const customer_routes = require('./router/auth_users.js').authenticated;
const genl_routes = require('./router/general.js').general;

// Create the Express application.
const app = express();

// Parse JSON request bodies.
app.use(express.json());

// Configure sessions for customer routes.
app.use("/customer", session({
  secret: "fingerprint_customer",
  resave: true,
  saveUninitialized: true
}));

// Authenticate protected customer routes using JWT.
app.use("/customer/auth/*", function auth(req, res, next) {
  // Get the Authorization header.
  const authHeader = req.headers.authorization;

  // Reject the request if the Authorization header is missing.
  if (!authHeader) {
    return res.status(401).json({
      message: "Unauthorized"
    });
  }

  // Extract the token from "Bearer <token>".
  const token = authHeader.split(" ")[1];

  // Reject the request if no token was provided.
  if (!token) {
    return res.status(401).json({
      message: "Unauthorized"
    });
  }

  // Verify the JWT using the same secret used during login.
  jwt.verify(token, "fingerprint_customer", (err, decoded) => {
    // Reject invalid or expired tokens.
    if (err) {
      return res.status(401).json({
        message: "Unauthorized"
      });
    }

    // Store the decoded user information on the request.
    req.user = decoded;

    // Continue to the protected route.
    next();
  });
});

const PORT = 5000;

// Register customer routes.
app.use("/customer", customer_routes);

// Register public routes.
app.use("/", genl_routes);

// Start the server.
app.listen(PORT, () => console.log("Server is running"));