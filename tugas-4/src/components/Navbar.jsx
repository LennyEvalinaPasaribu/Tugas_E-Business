import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <h1>MyWebsite</h1>
      <div>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact Us</Link>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  );
}