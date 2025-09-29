import React from 'react'
import { Link } from 'react-router-dom';

const PrintData = ({rio}) => {
    console.log(rio);
    
    
    
  return (
    <div>
     <h1>TRAINER NAME:{rio.trainer}</h1>
     <h1>SUBJECT:{rio.subject}</h1>
     <li>
      <Link to={`/edit/${id}`}>Edit</Link>
     </li>
    </div>
  )
}

export default PrintData