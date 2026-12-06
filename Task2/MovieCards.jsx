import React from 'react'
import './task2.css'
export default function MovieCards(movie) {
  return (
    <>
    <div className='movie-card'>
        <img src={movie.url} alt={movie.name} className='movie-image' />
        <h3>{movie.name}</h3>
    <div className="movie-number">{movie.id}</div>
    </div>
    </>
  )
}
