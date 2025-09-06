// src/components/Register.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import '../App.css';

const Register = () => {
  const [formdata, setFormData] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formdata, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      await axios.post("http://localhost:3000/user/register", formdata, { withCredentials: true });
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <div className="register">
      <form onSubmit={handleSubmit}>
        <div className="inputa">
          <label>Name</label>
          <input type="text" name="name" value={formdata.name} onChange={handleChange} required />
        </div>
        <div className="inputa">
          <label>Email</label>
          <input type="email" name="email" value={formdata.email} onChange={handleChange} required />
        </div>
        <div className="inputa">
          <label>Password</label>
          <input type="password" name="password" value={formdata.password} onChange={handleChange} required />
        </div>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button type="submit">Register</button>
        <span>Already have an account? <Link to="/login">Login</Link></span>
      </form>
    </div>
  );
};

export default Register;
