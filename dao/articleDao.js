"use strict";

import db from "../db/db.js";

class ArticleDAO {
  // getting the 3 most recent articles by ID (not by date)
  getRecentArticles() {
    return new Promise((resolve, reject) => {
      const query = `
        SELECT a.id, a.preview, c.name AS category
        FROM Article a
        JOIN Category c ON a.categoryId = c.id
        ORDER BY a.id DESC  -- Order by ID, most recent first
        LIMIT 3
      `;
      db.all(query, [], (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows);
        }
      });
    });
  }

  // getting articles by category
  getArticlesByCategory(categoryId) {
    return new Promise((resolve, reject) => {
      const query = `
        SELECT a.id, a.preview, c.name AS category
        FROM Article a
        JOIN Category c ON a.categoryId = c.id 
        WHERE c.id = ?
      `;
      db.all(query, [categoryId], (err, rows) => {
        if (err) {
          reject(err);
        } else {
          resolve(rows);
        }
      });
    });
  }

  // getting a single article by ID with category
  getArticleById(id) {
    return new Promise((resolve, reject) => {
      const query = `
        SELECT a.id, a.preview, a.content, a.author, a.dateWritten, a.rating, c.name AS category
        FROM Article a
        JOIN Category c ON a.categoryId = c.id  
        WHERE a.id = ?
      `;
      db.get(query, [id], (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve(row);
        }
      });
    });
  }

  // Adding a new article
  addArticle(article) {
    const { preview, content, author, dateWritten, rating, categoryId } =
      article;

    return new Promise((resolve, reject) => {
      const query = `
        INSERT INTO Article (preview, content, author, dateWritten, rating, categoryId)
        VALUES (?, ?, ?, ?, ?, ?)
      `;
      db.run(
        query,
        [preview, content, author, dateWritten, rating, categoryId],
        function (err) {
          if (err) {
            reject(err);
          } else {
            resolve({ id: this.lastID, ...article });
          }
        }
      );
    });
  }

  // Deleting an article by ID
  deleteArticleById(id) {
    return new Promise((resolve, reject) => {
      const query = `DELETE FROM Article WHERE id = ?`;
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

export { ArticleDAO };
