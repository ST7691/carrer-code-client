import React from "react";
import { motion } from "motion/react";
import team1 from "../../assets/team/team-1.jpg";
import team2 from "../../assets/team/team-2.jpg";
const Banner = () => {
  return (
    <div className="hero bg-base-200 min-h-96">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="flex-1">
          <motion.img
            src={team1}
            animate={{ y: [0, 50, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="max-w-sm border-blue-600 lg:border-s-8 border-s-4  lg:border-b-8 border-b-4 lg:rounded-t-[40px] rounded-t-2xl rounded-y-2xl lg:rounded-y-[40px] shadow-2xl"
          />

          <motion.img
            src={team2}
            animate={{ x: [100, 150, 100] }}
            transition={{ duration: 10,delay:3, repeat: Infinity }}
            className="max-w-sm border-blue-600 lg:border-s-8 border-s-4  lg:border-b-8 border-b-4 lg:rounded-t-[40px] rounded-t-2xl rounded-y-2xl lg:rounded-y-[40px] shadow-2xl"
          />
        </div>
        <div className="flex-1">
          <motion.h1
            initial={{ scale: 0 }}
            animate={{ scale: 1, transition: { duration: 2 } }}
            className="text-5xl font-bold"
          >
            Remote{" "}
            <motion.span
              animate={{
                color: ["#f55a42", "#6ff542", "#42bff5", "#f542d1"],
                transition: { duration: 2, repeat: Infinity },
              }}
            >
              Job
            </motion.span>{" "}
            for you !{" "}
          </motion.h1>
          <p className="py-6">
            Each month, more than 3 million job seekers turn to website in their
            search for work, making over 140,000 applications every single day
          </p>
          <button className="btn btn-primary">Get Started</button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
