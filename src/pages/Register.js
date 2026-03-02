import { useState } from "react";
import { Link } from "react-router-dom";

function Register() {
  const [role, setRole] = useState("freelancer");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);

  const [form, setForm] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    education: "",
    skills: "",
    experience: "",
  });

  const [error, setError] = useState("");

  // Strong password validation
  const validatePassword = (pwd) => {
    const strongPassword =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
    return strongPassword.test(pwd);
  };

  // 10-digit phone validation
  const validatePhone = (phone) => {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(phone);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validatePhone(form.phone)) {
      setError("Phone number must be exactly 10 digits.");
      return;
    }

    if (!validatePassword(form.password)) {
      setError(
        "Password must be 8+ chars, include uppercase, lowercase, number & special character."
      );
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError("");
    alert("Registration Successful (Demo)");
  };

  const handleClear = () => {
    setForm({
      username: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      education: "",
      skills: "",
      experience: "",
    });

    setRole("freelancer");
    setPasswordVisible(false);
    setConfirmVisible(false);
    setError("");
  };

  return (
    <>
      <h2 style={{ textAlign: "center" }}>Register</h2>

      <form onSubmit={handleSubmit}>

        <input
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          name="phone"
          type="tel"
          placeholder="Phone Number"
          value={form.phone}
          onChange={(e) => {
            const value = e.target.value.replace(/\D/g, "");
            if (value.length <= 10) {
              setForm({ ...form, phone: value });
            }
          }}
          required
        />

        {/* Password */}
        <div className="password-field">
          <input
            name="password"
            type={passwordVisible ? "text" : "password"}
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <span
            className="eye"
            onClick={() => setPasswordVisible(!passwordVisible)}
          >
            {passwordVisible ? "🙈" : "👁"}
          </span>
        </div>

        {/* Confirm Password */}
        <div className="password-field">
          <input
            name="confirmPassword"
            type={confirmVisible ? "text" : "password"}
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
            required
          />
          <span
            className="eye"
            onClick={() => setConfirmVisible(!confirmVisible)}
          >
            {confirmVisible ? "🙈" : "👁"}
          </span>
        </div>

        {error && <p className="error">{error}</p>}

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="freelancer">Freelancer</option>
          <option value="recruiter">Recruiter</option>
        </select>

        {/* Freelancer Fields */}
        {role === "freelancer" && (
          <>
            <input
              name="education"
              placeholder="Education"
              value={form.education}
              onChange={handleChange}
            />

            <input
              name="skills"
              placeholder="Skills"
              value={form.skills}
              onChange={handleChange}
            />

            <input
              name="experience"
              placeholder="Experience"
              value={form.experience}
              onChange={handleChange}
            />
          </>
        )}

        <div className="button-group">
          <button type="submit">Register</button>
          <button type="button" className="clear-btn" onClick={handleClear}>
            Clear
          </button>
        </div>

      </form>

      <p style={{ textAlign: "center" }}>
        Already have an account? <Link to="/">Login</Link>
      </p>
    </>
  );
}

export default Register;
