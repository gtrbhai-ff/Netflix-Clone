import React, { useEffect, useState } from 'react'
import './Player.css'
import {Link, useParams} from "react-router-dom"
import back_arrow_icon from "../../assets/back_arrow_icon.png"

function Player() {

  const {id} = useParams()

  const [apidata, setapidata] = useState({
    name : "",
    key : "",
    published_at : "",
    type : "",
  })

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4YzBkMzcyODcwNDI2N2E4MTEzOGJjOWNmNDBjYjgxMSIsIm5iZiI6MTc1NDA1MTQxOS4yNTUsInN1YiI6IjY4OGNiMzViNGU0OGQ5MmYyMjYxZTQ1MiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Y-iRRKt0lk7s2o8QioUXDXkf089nD841HS0fQlGcRpU'
    }
  };

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
      .then(res => res.json())
      .then(res => setapidata(res.results[0]))
      .then(res => console.log(res))
      .catch(err => console.error(err));
  }, [])

  return (
    <div className='player'>

      <Link to={"/"}><img src={back_arrow_icon} alt='gtr' /></Link>
      <iframe width='90%' height="90%" src={`https://www.youtube.com/embed/${apidata.key}`}
        title='Trailer' frameBorder="0" allowFullScreen ></iframe>

      <div className="player-info">
        <p>{apidata.published_at.slice(0,10)}</p>
        <p>{apidata.name}</p>
        <p>{apidata.type}</p>
      </div>

    </div>
  )
}

export default Player
