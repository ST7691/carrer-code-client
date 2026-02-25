import Lottie from "lottie-react";
import React, { use } from "react";
import { Link } from "react-router";
import registerLottis from "../../assets/lottis/Register.json";
import { AuthContext } from "../../Context/AuthContext";
import Social from "../../Shared/Social";
const Register = () => {
    const { createUser } = use(AuthContext);
  // --------------------handleregister---------------------
  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
      const password = form.password.value;
      console.log({ name, email, password })
      //   firebase sign up 
      createUser(email, password)
          .then(result => {
        console.log(result.user)
          })
          .catch(error => {
          console.log(error)
      })

      
  };
  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        {/* lotties file user  */}
        <div className="text-center lg:text-left">
          <Lottie
            className=" lg:w-[400px]"
            animationData={registerLottis}
            loop={true}
          ></Lottie>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <h1 className="text-5xl font-bold">Sign Up now!</h1>
            {/*----------- form--------- */}
            <form onSubmit={handleRegister} className="fieldset">
              {/* name */}
              <label className="label">Name</label>
              <input
                type="text"
                className="input"
                placeholder="Name"
                name="name"
              />
              {/* email */}
              <label className="label">Email</label>
              <input
                type="email"
                className="input"
                placeholder="Email"
                name="email"
              />
              {/* password */}
              <label className="label">Password</label>
              <input
                type="password"
                className="input"
                placeholder="Password"
                name="password"
              />
              {/* social */}
              <Social></Social>
              <div>
                Already have an Account?
                <span>
                  {" "}
                  <Link className="text-blue-600 underline" to={"/signin"}>
                    Login
                  </Link>
                </span>
              </div>
              <button className="btn btn-neutral mt-4">Sign Up</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
