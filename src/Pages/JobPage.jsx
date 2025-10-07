import  { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Link} from 'react-router-dom'
  import { FaMapMarker } from 'react-icons/fa';

import JobList from '../Components/JobList';

const JobPage = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await fetch(`/api/JobsData/${id}`); 
        const data = await res.json();
        
        setJob(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);
  return loading ? 'loading..' 
  :  < > <div key={job.id}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition  overflow-hidden"
            >
              <div className="text-sm text-gray-500 mb-2">{job.type}</div>
              <h3 className="text-2xl font-bold mb-2">{job.title}</h3>
             
              <p className="text-gray-700 mb-4">{job.description}</p>
               <button className='underline hover:text-indigo-500'> </button>
              <div className="font-semibold text-gray-800">{job.salary}</div>
              
              <div className="text-red-400">
                <FaMapMarker className='inline mr-1 '/>
                {job.location}</div>
              
            
            </div>

            <aside>
              
      <Link to="/jobs" className="text-blue-500 hover:underline">
        &larr; Back to Jobs
      
      </Link>
            </aside>
    </>
  

};

export default JobPage;
