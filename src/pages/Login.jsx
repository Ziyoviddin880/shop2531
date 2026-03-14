import React from "react";
import { NavLink } from "react-router-dom";

function Login() {
  return (
    <div>
      Login
      <NavLink to="/register">Register</NavLink>
    </div>
  );
}

export default Login;
