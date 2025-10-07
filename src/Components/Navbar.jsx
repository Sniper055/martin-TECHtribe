import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {

    
  return (
    
    <nav className='navbar flex bg-blue-700'>
       <div className='brand'>
        <ion-icon name="logo-react"></ion-icon>
         <h1 className="brand-name">TECHtribe</h1>
         </div>


        <ul className="list-items flex">
           <li><Link to="/">Home</Link></li>
           <li><Link to="/jobs">Jobs</Link></li>
           <li><Link to="/add-jobs">Add Jobs</Link></li>
           
            
        </ul>
       
    </nav>
  )
}

export default Navbar