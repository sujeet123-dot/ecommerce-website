import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import ErrorMessages from "../common/ErrorMessages";
import { useDispatch } from "react-redux";
import { login } from "../store/slices/authSlice";

const Login = () => {
  const [errorMessages, setErrorMessages] = useState([]);
  const emailRef = useRef();
  const passwordRef = useRef();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessages([]);
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: emailRef.current.value,
        password: passwordRef.current.value,
      }),
    });

    const data = await res.json();
    if (res.status === 200) {
      dispatch(login(data));
      navigate("/");
    } else if (res.status === 401) {
      setErrorMessages(data.errorMessages);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black px-6 py-12">
      <div className="w-full max-w-md bg-gray-900/70 backdrop-blur-xl border border-gray-700 rounded-2xl shadow-2xl p-8">
        <h1 className="text-3xl font-extrabold text-center mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-500">
          Log In
        </h1>

        {/* Error Messages */}
        {errorMessages.length > 0 && (
          <div className="mb-4">
            <ErrorMessages errorMessages={errorMessages} />
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300">
              Email
            </label>
            <input
              type="email"
              id="email"
              ref={emailRef}
              className="mt-1 block w-full rounded-md bg-gray-800 border border-gray-700 text-gray-200 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-300">
              Password
            </label>
            <input
              type="password"
              id="password"
              ref={passwordRef}
              className="mt-1 block w-full rounded-md bg-gray-800 border border-gray-700 text-gray-200 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2"
              required
            />
          </div>

          {/* Submit */}
          <div>
            <button
              type="submit"
              className="w-full py-3 px-6 rounded-lg font-semibold text-white 
              bg-gradient-to-r from-indigo-600 to-purple-600 
              hover:opacity-90 shadow-lg hover:shadow-indigo-700/40 
              transition duration-300"
            >
              Log Me In
            </button>
          </div>
        </form>

        {/* Extra links */}
        <p className="text-center text-gray-400 text-sm mt-6">
          Don’t have an account?{" "}
          <a href="/signup" className="text-indigo-400 hover:text-indigo-300 transition">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
