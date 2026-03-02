import { useState } from "react";

function FreelancerProfile() {
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");
  const [photo, setPhoto] = useState(null);

  const addSkill = () => {
    if (skillInput.trim() !== "") {
      setSkills([...skills, skillInput]);
      setSkillInput("");
    }
  };

  const removeSkill = (index) => {
    const newSkills = skills.filter((_, i) => i !== index);
    setSkills(newSkills);
  };

  return (
    <div className="profile-card">
      <h2>Freelancer Profile Setup</h2>

      {/* Profile Image */}
      <div className="photo-upload">
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setPhoto(URL.createObjectURL(e.target.files[0]))}
        />
        {photo && <img src={photo} alt="Preview" />}
      </div>

      <form>
        <input placeholder="Full Name" />
        <input placeholder="Education" />
        <input placeholder="Tech Stack (React, Django...)" />

        {/* Skills Tag Input */}
        <div className="skill-section">
          <input
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            placeholder="Add Skill"
          />
          <button type="button" onClick={addSkill}>
            Add
          </button>
        </div>

        <div className="skill-tags">
          {skills.map((skill, index) => (
            <span key={index} onClick={() => removeSkill(index)}>
              {skill} ✖
            </span>
          ))}
        </div>

        <select>
          <option>Select Experience</option>
          <option>0-1 Years</option>
          <option>1-3 Years</option>
          <option>3-5 Years</option>
          <option>5+ Years</option>
        </select>

        <textarea placeholder="Short Bio" rows="4"></textarea>

        <button type="submit">Save Profile</button>
      </form>
    </div>
  );
}

export default FreelancerProfile;
