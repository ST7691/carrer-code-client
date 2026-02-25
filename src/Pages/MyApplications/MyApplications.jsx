import React, { Suspense } from 'react'
import ApplicationStat from './ApplicationStat'
import ApplicationList from './ApplicationList'
import UseAuth from '../../hooks/UseAuth'
import { myApplicationPromise } from '../../api/applicationApi'
 

const MyApplications = () => {
    const {user} = UseAuth()
    return (
      <div>
        <ApplicationStat></ApplicationStat>
        <Suspense
          fallback={
            <span className="loading loading-spinner loading-xl"></span>
          }
        >
          {" "}
          <ApplicationList
            myApplicationPromise={myApplicationPromise(user.email)}
          ></ApplicationList>
        </Suspense>
      </div>
    );
}

export default MyApplications