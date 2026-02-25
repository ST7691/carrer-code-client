import React from "react";
import { Link, useLoaderData } from "react-router";

const JobDetails = () => {
    const {
      _id,
    title,
    location,
    salaryRange,
    description,
    requirements,
    company_logo,
    company,
  } = useLoaderData();
  // console.log(job)
  return (
    <div className="card bg-base-100 w-96 shadow-sm">
      <figure>
        <img src={company_logo} alt="Shoes" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <p> company : {company}</p>
        <p>{location}</p>
        <p>
          Salary : {salaryRange.min} - {salaryRange.max} {salaryRange.currency}
        </p>
        <p>{description}</p>
        <div>
          {requirements.map((skil, index) => (
            <button key={index} className="btn">
              {skil}
            </button>
          ))}
        </div>
        <div className="card-actions justify-end">
          <Link to={`/jobapply/${_id}`}>
            <button className="btn btn-primary">Apply Now</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
