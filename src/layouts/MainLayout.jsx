import React from "react";
import { NavLink, Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div>
      <header>
        <div className="">
          <div>
            <NavLink className="dark:text-white" to="/">LOGO</NavLink>
          </div>
          <nav>
            <NavLink className="dark:text-white" to="/about">About</NavLink>
            <NavLink className="dark:text-white" to="/contact">Contact</NavLink>
            <NavLink className="dark:text-white" to="/buys">Buys</NavLink>
            <NavLink className="dark:text-white" to="/likes">Likes</NavLink>
            <NavLink className="dark:text-white" to="/login">Login</NavLink>
            <select name="" id="">
              <option value="uz">UZB</option>
              <option value="en">ENG</option>
              <option value="ru">RUS</option>
            </select>
            <button
              onClick={() => {
                document.body.classList.toggle("dark");
              }}
            >
              Dark/Light
            </button>
          </nav>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>Footer</footer>
    </div>
  );
}

export default MainLayout;
