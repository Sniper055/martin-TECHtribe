import React from "react";
import { Link } from "react-router-dom";

const Main = () => {
    
    
   


  return (
    <section className="main grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 p-6">
      
      {/* Card 1 */}
      <div className="card-1 bg-violet-100 p-6 rounded-lg shadow-md flex flex-col w-full">
        <h2 className="text-2xl font-bold mb-2">For Developers</h2>
        <p className="text-gray-800 flex-grow">
          Browse for jobs and start your career today.
        </p>
        <Link to='/jobs' className="devbtn bg-violet-600 hover:bg-violet-700 transition duration-500 ease  text-white px-4 py-2 rounded mt-4 self-start">
          Browse jobs
        </Link>
      </div>

      {/* Card 2 */}
      <div className="card-2 bg-blue-100 p-6 rounded-lg shadow-md flex flex-col w-full">
        <h2 className="text-2xl font-bold mb-2">For Employers</h2>
        <p className="text-gray-800 flex-grow">
          Browse for good developers to handle your project today.
        </p>
        <Link to='add-jobs' className="devbtn bg-blue-600 hover:bg-blue-700 transition duration-500 ease text-white px-4 py-2 rounded mt-4 self-start">
          Add Jobs 
        </Link>
      </div>

     
    </section>
  );
};

export default Main;
