import React from 'react'
import Button from '@mui/material/Button';
import "../css/Card.css"

function Card({title, description, url}) {
  return (
    <div className="card">
        <div className="card-content">
            <h3>{title}</h3>
            <p>{description}</p>
            <a className={"flex justify-center px-3 py-3"} href={url} target="_blank" rel="noreferrer">
                <Button variant="contained" type="button" color="success"> View Code</Button>
                </a>
            </div>
      </div>

  )
}

export default Card