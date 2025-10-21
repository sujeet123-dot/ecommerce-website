import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import ErrorMessages from "../common/ErrorMessages";

const Signup = () => {
  const [errorMessages, setErrorMessages] = useState([]);
  const firstNameRef = useRef();
  const lastNameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();
  const confirmPasswordRef = useRef();
  const userTypeRef = useRef();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessages([]);

    try {
      const res = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: firstNameRef.current.value,
          lastName: lastNameRef.current.value,
          email: emailRef.current.value,
          password: passwordRef.current.value,
          confirmPassword: confirmPasswordRef.current.value,
          userType: userTypeRef.current.value,
        }),
      });

      if (res.status === 201) {
        navigate("/login");
        return;
      }

      const data = await res.json();
      setErrorMessages(data.errorMessages || [data.message || "Signup failed"]);
    } catch (error) {
      setErrorMessages([error.message]);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f0f] via-[#1a1a1a] to-[#2a2a2a] flex items-center justify-center p-6">
      {/* Glass Card */}
      <div className="w-full max-w-lg backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl shadow-2xl p-8">
        <h1 className="text-3xl font-bold text-center text-white mb-8 tracking-wide">
          Create Account
        </h1>

        <ErrorMessages errorMessages={errorMessages} />

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* First Name */}
          <div>
            <label htmlFor="firstName" className="block text-sm font-medium text-gray-300 mb-2">
              First Name
            </label>
            <input
              type="text"
              id="firstName"
              ref={firstNameRef}
              className="w-full rounded-lg bg-white/5 border border-white/10 text-gray-100 placeholder-gray-400 
                px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-inner"
              placeholder="Enter your first name"
              required
            />
          </div>

          {/* Last Name */}
          <div>
            <label htmlFor="lastName" className="block text-sm font-medium text-gray-300 mb-2">
              Last Name
            </label>
            <input
              type="text"
              id="lastName"
              ref={lastNameRef}
              className="w-full rounded-lg bg-white/5 border border-white/10 text-gray-100 placeholder-gray-400 
                px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-inner"
              placeholder="Enter your last name"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              ref={emailRef}
              className="w-full rounded-lg bg-white/5 border border-white/10 text-gray-100 placeholder-gray-400 
                px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-inner"
              placeholder="Enter your email"
              required
            />
          </div>

          {/* User Type */}
          <div>
            <label htmlFor="userType" className="block text-sm font-medium text-gray-300 mb-2">
              User Type
            </label>
            <select
              id="userType"
              ref={userTypeRef}
              className="w-full rounded-lg bg-white/5 border border-white/10 text-gray-700 
                px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-inner"
              required
            >
              <option value="customer">Customer</option>
              <option value="seller">Seller</option>
            </select>
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              ref={passwordRef}
              className="w-full rounded-lg bg-white/5 border border-white/10 text-gray-100 placeholder-gray-400 
                px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-inner"
              placeholder="Enter password"
              required
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-300 mb-2">
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              ref={confirmPasswordRef}
              className="w-full rounded-lg bg-white/5 border border-white/10 text-gray-100 placeholder-gray-400 
                px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-inner"
              placeholder="Confirm password"
              required
            />
          </div>

          {/* Submit */}
          <div>
            <button
              type="submit"
              className="w-full py-3 rounded-lg text-lg font-semibold text-white 
                bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500
                hover:from-pink-500 hover:to-indigo-500
                focus:outline-none focus:ring-4 focus:ring-pink-500/50
                transition-all duration-300 shadow-lg"
            >
              🚀 Sign Up
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;
