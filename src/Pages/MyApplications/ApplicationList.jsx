import React, { use } from 'react'
import JobRow  from './jobRow'
 
const ApplicationList = ({ myApplicationPromise }) => {
  const applications = use(myApplicationPromise);
  return (
    <div className="m-5">
      <h2 className="lg:text-4xl">jobs apply so far : {applications.length}</h2>
      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>
                #
              </th>
              <th>Name</th>
              <th>JobType</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {applications.map((application,index) =>
              <JobRow
                key={application._id}
                index={index}
                application={application}
              ></JobRow>)}
           
          </tbody>
       
        </table>
      </div>
    </div>
  );
};

export default ApplicationList