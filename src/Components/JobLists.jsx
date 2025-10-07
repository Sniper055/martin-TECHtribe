import { useEffect, useState } from "react";
import JobList from "./JobList";

const JobLists = ({ isHome = false }) => {
  const [JobsData, setJobsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [changeColor, setChangeColor] = useState(false);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const apiUrl = isHome ? '/api/JobsData?_limit=3' : '/api/JobsData';
        const res = await fetch(apiUrl);
        console.log("Response status:", res.status);
        const data = await res.json();
        console.log("Fetched data:", data);
        setJobsData(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [isHome]);

  return (
    <section
      onClick={() => setChangeColor((prev) => !prev)}
      className={`jobs px-4 py-10 transition-colors duration-500 ${
        changeColor ? "bg-violet-50" : "bg-blue-50"
      }`}
    >
      <div className="container-xl lg:container m-auto">
        <h2 className="text-indigo-700 text-3xl font-bold text-center mb-6">
          {isHome ? "Recent Jobs" : "Browse Jobs"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {loading
            ? "Loading..."
            : JobsData.map((job) => <JobList job={job} key={job.id} />)}
        </div>
      </div>
    </section>
  );
};

export default JobLists;
