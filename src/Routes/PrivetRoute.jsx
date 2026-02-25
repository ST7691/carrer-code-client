import React, { use } from "react";
import { AuthContext } from "../Context/AuthContext";
import { Navigate, useLocation } from "react-router";

const PrivetRoute = ({ children }) => {
  const { user, loading } = use(AuthContext);
    const location = useLocation();
    if (loading) {
        return   <span className="loading loading-dots loading-xl"></span>;
    }
    
    // console.log(location.pathname);

  if (!user) {
    return <Navigate state={location.pathname} to={"/signin"}></Navigate>;
  }
  return children;
};

export default PrivetRoute;
