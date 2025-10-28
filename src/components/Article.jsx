// src/components/Articles.js


import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/Article.css'; 

const Articles = () => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/articles/recent') 
      .then(response => {
        setArticles(response.data);
      })
      .catch(error => {
        console.error('There was an error fetching the articles!', error);
      });
  }, []);

  return (
    <div className="articles-container">
      <h2>Latest Articles</h2>
      <div className="articles-list">
        {articles.length > 0 ? (
          articles.map((article, index) => (
            <div key={index} className="article-card">
              <div className="article-image">
                <img src={article.image} alt={article.title} />
              </div>
              <div className="article-info">
                <p>{article.preview}</p>
                <button>View</button>
              </div>
            </div>
          ))
        ) : (
          <p>No articles available.</p>
        )}
      </div>
    </div>
  );
};

export default Articles;
