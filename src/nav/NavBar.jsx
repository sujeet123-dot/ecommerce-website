import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { logout } from '../components/store/slices/authSlice';

const NavBar = () => {
  const { isLoggedIn, userType } = useSelector(state => state.auth);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <nav className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 shadow-lg border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          {/* Left side */}
          <div className="flex items-center">
            <Link
              to="/"
              className="text-2xl font-extrabold tracking-wide bg-clip-text text-transparent 
              bg-gradient-to-r from-indigo-400 to-purple-500 hover:opacity-90 transition"
            >
              Complete Bazaar
            </Link>

            {/* Seller */}
            {isLoggedIn && userType === "seller" && (
              <div className="ml-10 flex items-center space-x-4">
                <Link
                  to="/add-product"
                  className="flex items-center text-gray-300 hover:text-white hover:bg-indigo-600 px-4 py-2 rounded-lg text-sm font-medium transition duration-300"
                >
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                  </svg>
                  Add Product
                </Link>
              </div>
            )}

            {/* Customer */}
            {isLoggedIn && userType === "customer" && (
              <div className="ml-10 flex items-center space-x-4">
                <Link
                  to="/cart"
                  className="flex items-center text-gray-300 hover:text-white hover:bg-indigo-600 px-4 py-2 rounded-lg text-sm font-medium transition duration-300"
                >
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  Cart
                </Link>
                <Link
                  to="/orders"
                  className="flex items-center text-gray-300 hover:text-white hover:bg-indigo-600 px-4 py-2 rounded-lg text-sm font-medium transition duration-300"
                >
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  Orders
                </Link>
              </div>
            )}
          </div>

          {/* Right side */}
          {!isLoggedIn && (
            <div className="flex items-center space-x-4">
              <Link
                to="/login"
                className="flex items-center text-gray-300 hover:text-white hover:bg-indigo-700 px-4 py-2 rounded-lg text-sm font-medium transition duration-300"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="flex items-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:opacity-90 px-4 py-2 rounded-lg text-sm font-semibold shadow-md hover:shadow-lg transition"
              >
                Signup
              </Link>
            </div>
          )}

          {isLoggedIn && (
            <div className="flex items-center space-x-4">
              <button
                onClick={handleLogout}
                className="flex items-center text-gray-300 hover:text-white hover:bg-red-600 px-4 py-2 rounded-lg text-sm font-medium transition duration-300"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
