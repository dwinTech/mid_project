const db = require("../config/db");

const User = {
  create: (user, callback) => {
    const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
    db.query(sql, [user.name, user.email, user.password], callback);
  },

  findByEmail: (email, callback) => {
    db.query("SELECT * FROM users WHERE email = ?", [email], callback);
  },

  findById: (id, callback) => {
    db.query("SELECT * FROM users WHERE id = ?", [id], callback);
  },

  updatePassword: (id, password, callback) => {
    db.query("UPDATE users SET password = ? WHERE id = ?", [password, id], callback);
  },

  updateProfile: (id, name, callback) => {
    db.query("UPDATE users SET name = ? WHERE id = ?", [name, id], callback);
  }
};

module.exports = User;
