// dao/categoryDao.js
"use strict";

import db from "../db/db.js";

class CategoryDAO {
  // Get all categories
  getAllCategories() {
    return new Promise((resolve, reject) => {
      const query = `SELECT id, name FROM Category`;
      db.all(query, [], (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows);
        }
      });
    });
  }

  // Add a new category
  addCategory(name) {
    return new Promise((resolve, reject) => {
      const query = `INSERT INTO Category (name) VALUES (?)`;
      db.run(query, [name], function (err) {
        if (err) {
          reject(err);
        } else {
          resolve({ id: this.lastID, name });
        }
      });
    });
  }

  // Get a single category by ID
  getCategoryById(id) {
    return new Promise((resolve, reject) => {
      const query = `SELECT id, name FROM Category WHERE id = ?`;
      db.get(query, [id], (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve(row);
        }
      });
    });
  }

  // Delete a category by ID
  deleteCategoryById(id) {
    return new Promise((resolve, reject) => {
      const query = `DELETE FROM Category WHERE id = ?`;
      db.run(query, [id], function (err) {
        if (err) {
          reject(err);
        } else {
          resolve({ deletedId: id });
        }
      });
    });
  }
}

export { CategoryDAO };
