"use strict";

import db from "../db/db.js";

class ArticleReviewDAO {
  // adding a new review for an article
  addArticleReview(review) {
    const { studentId, articleId, text, rating } = review;

    return new Promise((resolve, reject) => {
      const query = `
        INSERT INTO ArticleReview (studentId, articleId, text, rating)
        VALUES (?, ?, ?, ?)
      `;
      db.run(query, [studentId, articleId, text, rating], function (err) {
        if (err) {
          reject(new Error(`Error inserting article review: ${err.message}`));
        } else {
          resolve({ id: this.lastID, ...review });
        }
      });
    });
  }

  // getting reviews for a specific article
  getArticleReviews(articleId) {
    return new Promise((resolve, reject) => {
      const query = `
        SELECT r.text, r.rating, s.name, s.surname
        FROM ArticleReview r
        JOIN Student s ON r.studentId = s.id
        WHERE r.articleId = ?
        ORDER BY r.id ASC
      `;
      db.all(query, [articleId], (err, rows) => {
        if (err) {
          reject(new Error(`Error fetching article reviews: ${err.message}`));
        } else {
          resolve(rows);
        }
      });
    });
  }
}

export { ArticleReviewDAO };
