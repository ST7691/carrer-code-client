import React, { useEffect, useState } from "react";
import JobCard from "../../Shared/JobCard";

const HotJobs = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/jobs")
      .then((res) => res.json())
      .then((data) => setJobs(data));
  }, []);

  return (
    <div>
      <div className="text-center m-5">
        <h2 className="lg:text-4xl">Jobs of the day</h2>
        <p>Search and connect with the right candidates faster</p>
      </div>
      <div className="grid gap-4 grid-cols-1 lg:grid-cols-3 md:grid-cols-2">
        {jobs.map((job) => (
          <JobCard key={job._id} job={job}></JobCard>
        ))}
      </div>
    </div>
  );
};

export default HotJobs;
