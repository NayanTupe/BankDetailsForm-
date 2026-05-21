import { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost/backend";

function Signup({ onShowLogin }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
    role: "Admin",
  });

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setMessage("");

    if (
      !formData.fullName ||
      !formData.email ||
      !formData.username ||
      !formData.password
    ) {
      setError("All fields are required");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Password and confirm password do not match");
      return;
    }

    try {
      const response = await axios.post(`${API_URL}/signup.php`, formData);   // axios POST request to the signup.php endpoint in the backend, sending the formData as the request body. The response from the server is stored in the response variable.
      if (response.data.status) {
        setMessage("Signup successful. Please login now.");
        setFormData({
          fullName: "",
          email: "",
          username: "",
          password: "",
          confirmPassword: "",
          role: "Admin",
        });
      } else {
        setError(response.data.message);
      }
    } catch (error) {
      setError("Signup API error. Please check backend.");
    }
  };

  return (
    <div className="loginPage">
      <div className="loginLeft">
        <span className="loginBadge">Create Admin</span>
        <h1>Register BankDetails Admin</h1>
        <p>Create a secure admin account to access the dashboard.</p>
      </div>

      <form className="loginCard" onSubmit={handleSubmit}>
        <div className="loginLogo">BD</div>

        <h2>Admin Signup</h2>
        <p>Fill admin details to create account.</p>

        <div className="loginField">
          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter full name"
          />
        </div>

        <div className="loginField">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email"
          />
        </div>

        <div className="loginField">
          <label>Username</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Choose username"
          />
        </div>

        <div className="loginField">
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Create password"
          />
        </div>

        <div className="loginField">
          <label>Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm password"
          />
        </div>

        <div className="loginField">
          <label>Role</label>
          <select name="role" value={formData.role} onChange={handleChange}>
            <option value="Admin">Admin</option>
            <option value="Super Admin">Super Admin</option>
          </select>
        </div>

        {error && <div className="loginError">{error}</div>}
        {message && <div className="signupSuccess">{message}</div>}

        <button type="submit" className="loginButton">
          Create Account
        </button>

        <small className="demoText">
          Already have account?{" "}
          <span className="linkText" onClick={onShowLogin}>
            Login
          </span>
        </small>
      </form>
    </div>
  );
}

export default Signup;