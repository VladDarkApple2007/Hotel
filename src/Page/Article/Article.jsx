import React, { useEffect, useState } from 'react';
import { FaArrowRight, FaBookOpen } from 'react-icons/fa';
import './article.css';

export default function Article() {
  const [article, setArticle] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("https://6772831eee76b92dd49287ea.mockapi.io/article");
      const result = await res.json();
      setArticle(result);
    }
    fetchData();
  }, []);

  return (
    <section className="section-article">
      <div className="section-article__container">
        <div className="article-header">
          <FaBookOpen className="article-icon" />
          <h3>Travel Articles & Stories</h3>
          <p>Discover amazing travel experiences and tips from our guests</p>
        </div>
        
        <div className="article-blocks__container">
          {article.map((item, index) => (
            <div className="article-block" key={index}>
              <div className="article-card yellow">
                <div className="article-content">
                  <h4 className="article-title">{item.titleYel}</h4>
                  <p className="article-desc">{item.descYel}</p>
                  <button className='article-continue_btn'>
                    <span>Read More</span>
                    <FaArrowRight className="btn-icon" />
                  </button>
                </div>
              </div>
              
              <div className="article-card blue">
                <div className="article-content">
                  <h4 className="article-title">{item.titleBlue}</h4>
                  <p className="article-desc">{item.descBlue}</p>
                  <button className='article-continue_btn'>
                    <span>Read More</span>
                    <FaArrowRight className="btn-icon" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}