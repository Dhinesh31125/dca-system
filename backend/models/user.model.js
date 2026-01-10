// backend/models/user.model.js
const db = require("../config/db");

/**
 * Create new user
 */
exports.createUser = (user) => {
  const query = `
    INSERT INTO users (name, email, password, role)
    VALUES (?, ?, ?, ?)
  `;
  return db.execute(query, [
    user.name,
    user.email,
    user.password,
    user.role
  ]);
};

/**
 * Find user by email
 */
exports.findByEmail = (email) => {
  return db.execute(
    `SELECT * FROM users WHERE email = ?`,
    [email]
  );
};

/**
 * Get user by ID
 */
exports.findById = (id) => {
  return db.execute(
    `SELECT id, name, email, role FROM users WHERE id = ?`,
    [id]
  );
};
