// src/components/PrivateRoute.jsx


// const PrivateRoute = ({ children }) => {
//   const isAuthenticated = localStorage.getItem("user"); // you can also check cookies
//   return isAuthenticated ? children : <Navigate to="/login" />;
// };
// const PrivateRoute = ({ children }) => {
//   const token = cookieStore.getItem("access_token"); // or get from cookie
//   return token ? children : <Navigate to="/login" />;
// };


import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";
  return isAuthenticated ? children : <Navigate to="/login" />;
};

export default PrivateRoute;




