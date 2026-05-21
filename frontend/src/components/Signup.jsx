import { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost/backend";

function Signup({ onShowLogin }) {
  const [formData, setFormData] = useState({  // Form data state
    fullName: "",
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
    role: "Admin",
  });

  const [error, setError] = useState("");    // For error messages
  const [message, setMessage] = useState("");   // For success messages

  const handleChange = (event) => {    // Update form data on input change, event target name is used to identify which field is being updated
    setFormData({
      ...formData,                   // Spread existing form data
      [event.target.name]: event.target.value,     // Update the specific field that changed
    });
  };

  const handleSubmit = async (event) => {       // Handle form submission, prevent default form behavior  
    event.preventDefault();                      //event.preventDefault() page reload होणे थांबवतो.

    setError("");                 // नवीन validation किंवा API call आधी जुने error/message clear करतो.
    setMessage("");

    if (                          // condition frontend validation साठी, सर्व fields भरलेले आहेत का ते तपासतो → error दाखवतो.
      !formData.fullName ||
      !formData.email ||
      !formData.username ||
      !formData.password
    ) {
      setError("All fields are required");
      return;
    }

    if (formData.password !== formData.confirmPassword) {          // Password आणि confirm password match आहेत का ते तपासतो → error दाखवतो.
      setError("Password and confirm password do not match");
      return;
    }

    try {
      const response = await axios.post(`${API_URL}/signup.php`, formData);   // API call backend ला form data पाठवतो, response मध्ये backend कडून आलेले data असते. axios.post() method वापरून POST request पाठवतो, URL आणि formData पास करतो.

      if (response.data.status) {            // response.data.status true असल्यास signup successful मानतो, success message set करतो आणि form data reset करतो.
        setMessage("Signup successful. Please login now.");

        setFormData({            // form data reset करतो, सर्व fields पुन्हा रिकामे करतो आणि role default "Admin" वर सेट करतो.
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
    } catch (error) {             // API call मध्ये error आल्यास catch block मध्ये येतो, error message set करतो आणि console मध्ये error log करतो.
      setError("Signup API error. Please check backend.");
      console.log(error);
    }
  };

  return (
    <div className="loginPage">
      <div className="loginLeft">
        <span className="loginBadge">Create Admin</span>

        <h1>Register BankDetails Admin</h1>

        <p>Create a secure admin account to access the dashboard.</p>
      </div>

      <form className="loginCard" onSubmit={handleSubmit}>    // Signup form, onSubmit event handler set to handleSubmit function, form data backend ला पाठवतो.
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