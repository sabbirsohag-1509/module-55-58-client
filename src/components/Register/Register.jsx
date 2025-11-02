import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

const Register = () => {
  const { createUser, googleSignInUser } = useContext(AuthContext);

  const signInHandler = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const photoURL = e.target.photoURL.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    console.log(name, photoURL, email, password);

    createUser(email, password)
      .then((result) => {
        console.log("User created:", result.user);

        // Create a user in the database
        const newUser = {
          name: name,
          email: result.user.email,
          provider: "email-password",
          photoURL: photoURL,
        };
        fetch(`http://localhost:3000/users`, {
          method: "POST",
          headers: {
            "content-Type": "application/json",
          },
          body: JSON.stringify(newUser),
        })
          .then((res) => res.json())
          .then((data) => {
            console.log(data);
          });
      })
      .catch((error) => {
        console.error("Error creating user:", error.message);
      });
  };

  const googleSignInHandler = () => {
    googleSignInUser()
      .then((result) => {
        console.log("Google login:", result.user);
        //create a user in the database
        const newUser = {
          name: result.user.displayName,
          email: result.user.email,
          provider: "google",
          photoURL: result.user.photoURL,
        };
        fetch(`http://localhost:3000/users`, {
          method: "POST",
          headers: {
            "content-Type": "application/json",
          },
          body: JSON.stringify(newUser),
        })
          .then((res) => res.json())
          .then((data) => {
            console.log(data);
          });
      })
      .catch((error) => console.error(error.message));
  };

  return (
    <div className="card bg-base-100 w-full max-w-sm mx-auto mt-10 shadow-2xl">
      <h1 className="text-3xl text-center font-bold mt-5">Register now!</h1>
      <div className="card-body">
        <form onSubmit={signInHandler}>
          <fieldset className="space-y-3">
            <div>
              <label className="label font-semibold">Name</label>
              <input
                type="text"
                className="input input-bordered w-full"
                name="name"
                placeholder="Name"
                required
              />
            </div>

            <div>
              <label className="label font-semibold">Photo URL</label>
              <input
                type="text"
                className="input input-bordered w-full"
                name="photoURL"
                placeholder="Photo URL"
              />
            </div>

            <div>
              <label className="label font-semibold">Email</label>
              <input
                type="email"
                className="input input-bordered w-full"
                name="email"
                placeholder="Email"
                required
              />
            </div>

            <div>
              <label className="label font-semibold">Password</label>
              <input
                type="password"
                className="input input-bordered w-full"
                name="password"
                placeholder="Password"
                required
              />
            </div>

            <div className="flex justify-end">
              <a className="link link-hover text-sm">Forgot password?</a>
            </div>

            <button className="btn btn-neutral w-full mt-3">Register</button>
          </fieldset>

          {/* Google Login */}
          <button
            onClick={googleSignInHandler}
            className="btn bg-white text-black border-[#e5e5e5] w-full mt-3 flex items-center justify-center gap-2"
          >
            <svg
              aria-label="Google logo"
              width="16"
              height="16"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 512 512"
            >
              <g>
                <path d="m0 0H512V512H0" fill="#fff"></path>
                <path
                  fill="#34a853"
                  d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                ></path>
                <path
                  fill="#4285f4"
                  d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                ></path>
                <path
                  fill="#fbbc02"
                  d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                ></path>
                <path
                  fill="#ea4335"
                  d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                ></path>
              </g>
            </svg>
            Login with Google
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
