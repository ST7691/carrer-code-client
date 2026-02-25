import React from "react";
import { Link, useParams } from "react-router";
import UseAuth from "../../hooks/UseAuth";
import axios from "axios";
import Swal from "sweetalert2";

const JobApply = () => {
  const { id: jobId } = useParams();
  const { user } = UseAuth();
  console.log(jobId, user);
  // -------handleApply--------
  const handleApply = (e) => {
    e.preventDefault();
    const form = e.target;
    const link = form.link.value;
    const github = form.github.value;
    const resume = form.resume.value;
      console.log({ link, github, resume });
      const application = {
        jobId,
        applicant: user.email,
        link,
        github,
        resume,
      };
     axios
       .post("http://localhost:3000/applications", application)
         .then((res) => {
             if (res.data.insertedId) {
                   Swal.fire({
                           position: "top",
                           icon: "success",
                           title: "your application hase been submited",
                           showConfirmButton: false,
                           timer: 1500,
                         });
                     
           } console.log(res.data);
       })
       .catch((error) => {
         console.log(error);
       });
  };
  return (
    <div className="m-5">
          <h2 className="lg:text-4xl py-5">Apply this jon : <Link className="text-blue-500 underline" to={`/Jobs/${jobId}`}> job Details </Link></h2>
      <form
        onSubmit={handleApply}
        className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4"
      >
        <label className="label">LinkedIn Link</label>
        <input
          type="url"
          className="input"
          name="link"
          placeholder="link in profile link"
        />

        <label className="label">Git hub </label>
        <input
          type="url"
          className="input"
          name="github"
          placeholder="git hub link"
        />

        <label className="label">Resume</label>
        <input
          type="url"
          className="input"
          name="resume"
          placeholder="resume link"
        />
        <input type="submit"  className="btn pt-4" value="Apply" />
      </form>
    </div>
  );
};

export default JobApply;
