import { useState } from "react";
import axiosInstance from "../api/axiosInstance";

function FreelancerProfile() {
  const [form, setForm] = useState({
    education: "",
    tech_stack: "",
    skills: "",
    experience: "",
    bio: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axiosInstance.post("freelancer/profile/", form);
    alert("Profile Created Successfully!");
  };

  return (
    <div className="profile-container">
      <h2>Freelancer Profile Setup</h2>
      <form onSubmit={handleSubmit}>
        <input name="education" placeholder="Education" onChange={handleChange} required />
        <input name="tech_stack" placeholder="Tech Stack (React, Django...)" onChange={handleChange} required />
        <input name="skills" placeholder="Skills (comma separated)" onChange={handleChange} required />
        <input name="experience" placeholder="Experience (Years)" onChange={handleChange} required />
        <textarea name="bio" placeholder="Short Bio" onChange={handleChange} required />
        <button type="submit">Save Profile</button>
      </form>
    </div>
  );
}

export default FreelancerProfile;
