import React from 'react'
import { Outlet } from 'react-router'
import Navber from '../Shared/Navber'
import Footer from '../Shared/Footer'

const MainRoot = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <Navber></Navber>
      <div className="">
        <Outlet></Outlet>
      </div>
      <Footer></Footer>
    </div>
  );
}

export default MainRoot