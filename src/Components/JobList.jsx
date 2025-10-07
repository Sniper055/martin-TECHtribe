import React from 'react'
import {FaMapMarker } from 'react-icons/fa'
import { Link, NavLink } from 'react-router-dom';

const JobList = ({job}) => {
    const [showfulldescription, setShowFullDescription] = React.useState(false);
let description = job.description || ' ';
if(!showfulldescription){
  description = description.substring(0,90) + '...';
}

  return (
    <div
              key={job.id}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition  overflow-hidden"
            >
              <div className="text-sm text-gray-500 mb-2">{job.type}</div>
              <h3 className="text-2xl font-bold mb-2">{job.title}</h3>
             
              <p className="text-gray-700 mb-4">{description}</p>
               <button className='underline hover:text-indigo-500' onClick={()=>setShowFullDescription((  prevState) => !prevState)}> {showfulldescription ? 'show less' : 'show more' } </button>
              <div className="font-semibold text-gray-800">{job.salary}</div>
              
              <div className="text-red-400">
                <FaMapMarker className='inline mr-1 '/>
                {job.location}</div>
              
              <Link
                to={`/jobs/${job.id}`}
                className="text-white p-2 mt-3 inline-block justify-end  hover:underline bg-blue-500 rounded transition duration-300 ease "
              >
                Read more →
              </Link>
            </div>
  )
}

export default JobList