// components/Auth/LogIn.jsx
import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { useLocation, useNavigate} from 'react-router';


const LogIn = () => {

  const { signInUser, googleSignInUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  // Email/password login Handler
  const logInHandler = (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    signInUser(email, password)
      .then((result) => {
        console.log('Logged in:', result.user);
        navigate(location.state || '/');  

        //database create
        const newUser = {
          email: result.user.email,
          provider: 'email-password',
        }
        fetch(`http://localhost:3000/users`, {
          method: 'POST',
          headers: {
            'content-type':'application/json'
          },
          body: JSON.stringify(newUser)
        })
          .then(res => res.json())
          .then(data => {
            console.log('Email-pass database create', data);
        })

      })
      .catch((err) => console.error(err.message));
  };

  // Google login
  const googleSignInHandler = () => {
    googleSignInUser()
      .then((result) => {
        console.log('Google login:', result.user);
        navigate(location.state || '/');  
        
        // Create a user in the database 
        const newUser = {
          name: result.user.displayName,
          email: result.user.email,
          provider: 'google',
          photoURL: result.user.photoURL
        }
        fetch(`http://localhost:3000/users`, {
          method: 'POST',
           headers: {
                    'content-Type': 'application/json',
                },
                body: JSON.stringify(newUser)
        })
          .then(res => res.json())
          .then(data => {
          console.log('Google LogIn',data)
        })

      })
      .catch((err) => console.error(err.message));
  };

  return (
    <div className="card bg-base-100 w-full mx-auto mt-5 max-w-sm shrink-0 shadow-2xl">
      <h1 className="text-2xl text-center pt-5 font-bold">Login now!</h1>
      <div className="card-body">
        <form onSubmit={logInHandler}>
          <label className="label">Email</label>
          <input
            type="email"
            name="email"
            className="input mb-3"
            placeholder="Email"
            required
          />

          <label className="label">Password</label>
          <input
            type="password"
            name="password"
            className="input mb-3"
            placeholder="Password"
            required
          />

          <button type="submit" className="btn btn-neutral mt-4 w-full">
            Login
          </button>
        </form>

        <div className="divider">OR</div>

        <button
          onClick={googleSignInHandler}
          className="btn bg-white text-black border-[#e5e5e5] w-full flex items-center justify-center gap-2"
        >
          <svg width="16" height="16" viewBox="0 0 512 512">
            <g>
              <path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path>
              <path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path>
              <path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path>
              <path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path>
            </g>
          </svg>
          Login with Google
        </button>
      </div>
    </div>
  );
};

export default LogIn;
