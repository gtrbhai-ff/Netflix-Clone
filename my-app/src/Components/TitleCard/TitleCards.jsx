import React, { useEffect, useState } from 'react';
import './TitleCards.css';
import { Link } from 'react-router-dom';

const TitleCards = ({ title, category }) => {
  
  const [apidata, setApidata] = useState([]);

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4YzBkMzcyODcwNDI2N2E4MTEzOGJjOWNmNDBjYjgxMSIsIm5iZiI6MTc1NDA1MTQxOS4yNTUsInN1YiI6IjY4OGNiMzViNGU0OGQ5MmYyMjYxZTQ1MiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Y-iRRKt0lk7s2o8QioUXDXkf089nD841HS0fQlGcRpU'
    }
  };

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${category ? category : "now_playing"}?language=en-US&page=1`, options)
      .then(res => res.json())
      .then(res => setApidata(res.results))
      .then(res => console.log(res))
      .catch(err => console.error(err));
  }, [])


  return (
    <div className="titlecards">
      <h2>{title || "Popular on Netflix"}</h2>
      <div className="card-list">
        {apidata.map((item, index) => (
          <Link to={`/Player/${item.id}`} className="card" key={index}>
            <img
              src={
                item.backdrop_path
                  ? `https://image.tmdb.org/t/p/w500${item.backdrop_path}`
                  : item.poster_path
                    ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
                    : 'https://via.placeholder.com/500x281?text=No+Image'
              }
              alt={item.original_title}
            />
            <p>{item.original_title}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TitleCards;

