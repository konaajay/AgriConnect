import React, { useState } from "react";
import "./ExpertTipsForm.css";

const ExpertTipsForm = () => {
  const [isFarmer, setIsFarmer] = useState(null);
  const [formData, setFormData] = useState({
    crops: '',
    challenges: '',
    inputs: '',
    yieldAdvice: false,
    experience: '',
    irrigation: '',
    pests: '',
    fertilizers: '',
    state: '',
    district: '',
    mandal: '',
    soilType: '',
    stage: '',

    // For non-farmers
    planningToFarm: '',
    interestedIn: '',
    guidanceNeeded: '',
    landAccess: '',
    language: '',
  });

  const handleSelection = (value) => {
    setIsFarmer(value);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", { isFarmer, ...formData });
    alert("Form submitted! Check the console for details.");
  };

  return (
    <div className="expert-form">
      <h2>Expert Advice Questionnaire</h2>

      {/* Selection: Are you a farmer? */}
      {isFarmer === null && (
        <div className="expert-form__question">
          <p>Are you currently involved in farming?</p>
          <div className="expert-form__buttons">
            <button onClick={() => handleSelection(true)} className="expert-form_btn expert-form_btn--yes">Yes</button>
            <button onClick={() => handleSelection(false)} className="expert-form_btn expert-form_btn--no">No</button>
          </div>
        </div>
      )}

      {/* ✅ Farmer Form */}
      {isFarmer === true && (
        <form className="expert-form__section" onSubmit={handleSubmit}>
          <h3>Farmer Details</h3>

          <label>
            What crops are you currently growing?
            <input type="text" name="crops" value={formData.crops} onChange={handleChange} />
          </label>

          <label>
            Years of Experience:
            <select name="experience" value={formData.experience} onChange={handleChange}>
              <option value="">Select</option>
              <option value="0-2">0-2 years</option>
              <option value="3-5">3-5 years</option>
              <option value="6+">6+ years</option>
            </select>
          </label>

          <label>
            What challenges are you facing?
            <textarea name="challenges" value={formData.challenges} onChange={handleChange} rows="3" />
          </label>

          <label>
            Do you use fertilizers or pesticides?
            <select name="inputs" value={formData.inputs} onChange={handleChange}>
              <option value="">Select</option>
              <option value="organic">Organic</option>
              <option value="chemical">Chemical</option>
              <option value="both">Both</option>
            </select>
          </label>

          <label>
            Irrigation Type:
            <select name="irrigation" value={formData.irrigation} onChange={handleChange}>
              <option value="">Select</option>
              <option value="drip">Drip</option>
              <option value="sprinkler">Sprinkler</option>
              <option value="manual">Manual</option>
              <option value="flood">Flood</option>
            </select>
          </label>

          <label>
            Fertilizers Used:
            <textarea name="fertilizers" value={formData.fertilizers} onChange={handleChange} />
          </label>

          <label>
            Pests Noticed:
            <textarea name="pests" value={formData.pests} onChange={handleChange} />
          </label>

          <label>
            Would you like advice on improving yield?
            <input
              type="checkbox"
              name="yieldAdvice"
              checked={formData.yieldAdvice}
              onChange={handleChange}
            />
          </label>

          <button type="submit" className="expert-form__submit">Submit</button>
        </form>
      )}

      {/* ❌ Non-Farmer Form */}
      {isFarmer === false && (
        <form className="expert-form__section" onSubmit={handleSubmit}>
          <h3>New / Interested in Farming</h3>

          <label>
            Are you planning to start farming?
            <select name="planningToFarm" value={formData.planningToFarm} onChange={handleChange}>
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </label>

          <label>
            What type of farming are you interested in?
            <input type="text" name="interestedIn" value={formData.interestedIn} onChange={handleChange} />
          </label>

          <label>
            What kind of guidance are you looking for?
            <textarea name="guidanceNeeded" value={formData.guidanceNeeded} onChange={handleChange} rows="3" />
          </label>

          <label>
            Do you have access to land?
            <select name="landAccess" value={formData.landAccess} onChange={handleChange}>
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
              <option value="planning">Planning to acquire</option>
            </select>
          </label>

          <label>
            Preferred language for advice:
            <input type="text" name="language" value={formData.language} onChange={handleChange} />
          </label>

          <button type="submit" className="expert-form__submit">Submit</button>
        </form>
      )}
    </div>
  );
};

export default ExpertTipsForm;
