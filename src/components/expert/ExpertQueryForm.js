import React, { useState } from "react";
import ExpertService from "../../services/ExpertService";
import "./ExpertQueryForm.css";
import { useAuth } from "../../context/AuthContext";

export default function ExpertQueryForm() {
  const { user } = useAuth(); // ✅ Context user

  const initialFormState = {
    title: "",
    description: "",
    guestName: "",
    guestEmail: "",
    guestPhone: "",
    isFarmer: false,
    isExperienced: false,
    planningToFarm: false,
    landAccess: false,
    language: "",
    crops: "",
    stage: "",
    soilType: "",
    irrigation: "",
    pests: "",
    fertilizers: "",
    yieldAdvice: "",
    interestedIn: "",
    guidanceNeeded: "",
    challenges: "",
    imagesFiles: [],
    surroundings: { nearWaterSource: false, nearFactory: false, notes: "" },
    state: "",
    district: "",
    mandal: "",
  };

  const [form, setForm] = useState(initialFormState);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name.includes("surroundings.")) {
      const key = name.split(".")[1];
      setForm({
        ...form,
        surroundings: { ...form.surroundings, [key]: type === "checkbox" ? checked : value },
      });
    } else {
      setForm({ ...form, [name]: type === "checkbox" ? checked : value });
    }
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setForm({ ...form, imagesFiles: files });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      title: form.title,
      description: form.description,
      guestName: user ? null : form.guestName || null,
      guestEmail: user ? null : form.guestEmail || null,
      guestPhone: user ? null : form.guestPhone || null,
      isFarmer: form.isFarmer || false,
      isExperienced: form.isExperienced || false,
      planningToFarm: form.planningToFarm || false,
      landAccess: form.landAccess || false,
      language: form.language || "",
      crops: form.crops ? form.crops.split(",").map((c) => c.trim()) : [],
      stage: form.stage || "",
      soilType: form.soilType || "",
      irrigation: form.irrigation || "",
      pests: form.pests || "",
      fertilizers: form.fertilizers || "",
      yieldAdvice: form.yieldAdvice || "",
      interestedIn: form.interestedIn ? form.interestedIn.split(",").map((c) => c.trim()) : [],
      guidanceNeeded: form.guidanceNeeded || "",
      challenges: form.challenges || "",
      surroundingsNotes: form.surroundings.notes || "",
      nearWaterSource: form.surroundings.nearWaterSource || false,
      nearFactory: form.surroundings.nearFactory || false,
      state: form.state || "",
      district: form.district || "",
      mandal: form.mandal || "",
      userId: user ? user.id : null,
    };

    try {
      await ExpertService.submitQuery(payload, form.imagesFiles);
      setMessage("Query submitted successfully!");
      setForm(initialFormState);
    } catch (err) {
      console.error(err.response || err);
      setMessage("Failed to submit query.");
    }
  };

  return (
    <div className="expert-query-form">
      <h2>Submit Expert Query</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
        />

        {!user && (
          <>
            <input
              name="guestName"
              placeholder="Your Name"
              value={form.guestName}
              onChange={handleChange}
              required
            />
            <input
              name="guestEmail"
              placeholder="Email"
              value={form.guestEmail}
              onChange={handleChange}
              required
            />
            <input
              name="guestPhone"
              placeholder="Phone"
              value={form.guestPhone}
              onChange={handleChange}
            />
          </>
        )}

        <label>
          Are you a farmer?
          <input
            type="checkbox"
            name="isFarmer"
            checked={form.isFarmer}
            onChange={handleChange}
          />
        </label>

        {form.isFarmer && (
          <>
            <label>
              Experienced Farmer?
              <input
                type="checkbox"
                name="isExperienced"
                checked={form.isExperienced}
                onChange={handleChange}
              />
            </label>

            {form.isExperienced ? (
              <>
                <input
                  name="crops"
                  placeholder="Crops (comma separated)"
                  value={form.crops}
                  onChange={handleChange}
                />
                <input
                  name="soilType"
                  placeholder="Soil Type"
                  value={form.soilType}
                  onChange={handleChange}
                />
                <input
                  name="stage"
                  placeholder="Stage"
                  value={form.stage}
                  onChange={handleChange}
                />
                <input
                  name="irrigation"
                  placeholder="Irrigation Methods"
                  value={form.irrigation}
                  onChange={handleChange}
                />
                <input
                  name="pests"
                  placeholder="Pests"
                  value={form.pests}
                  onChange={handleChange}
                />
                <input
                  name="fertilizers"
                  placeholder="Fertilizers"
                  value={form.fertilizers}
                  onChange={handleChange}
                />
                <input
                  name="yieldAdvice"
                  placeholder="Yield Advice"
                  value={form.yieldAdvice}
                  onChange={handleChange}
                />
              </>
            ) : (
              <>
                <label>
                  Planning to start farming?
                  <input
                    type="checkbox"
                    name="planningToFarm"
                    checked={form.planningToFarm}
                    onChange={handleChange}
                  />
                </label>
                <input
                  name="interestedIn"
                  placeholder="Interested Crops"
                  value={form.interestedIn}
                  onChange={handleChange}
                />
                <input
                  name="guidanceNeeded"
                  placeholder="Guidance Needed"
                  value={form.guidanceNeeded}
                  onChange={handleChange}
                />
                <label>
                  Do you have land?
                  <input
                    type="checkbox"
                    name="landAccess"
                    checked={form.landAccess}
                    onChange={handleChange}
                  />
                </label>
                <input
                  name="language"
                  placeholder="Preferred Language"
                  value={form.language}
                  onChange={handleChange}
                />
              </>
            )}
          </>
        )}

        <textarea
          name="challenges"
          placeholder="Describe any challenges you are facing"
          value={form.challenges}
          onChange={handleChange}
        />

        <label>
          Attach Image(s) of Crop (optional)
          <input type="file" multiple accept="image/*" onChange={handleImageUpload} />
        </label>

        {form.imagesFiles.length > 0 && (
          <div className="image-preview">
            {form.imagesFiles.map((file, idx) => (
              <img key={idx} src={URL.createObjectURL(file)} alt="preview" />
            ))}
          </div>
        )}

        <label>
          Near Water Source?
          <input
            type="checkbox"
            name="surroundings.nearWaterSource"
            checked={form.surroundings.nearWaterSource}
            onChange={handleChange}
          />
        </label>
        <label>
          Near Factory?
          <input
            type="checkbox"
            name="surroundings.nearFactory"
            checked={form.surroundings.nearFactory}
            onChange={handleChange}
          />
        </label>
        <input
          name="surroundings.notes"
          placeholder="Other notes about surroundings"
          value={form.surroundings.notes}
          onChange={handleChange}
        />

        <h3>Location</h3>
        <input name="state" placeholder="State" value={form.state} onChange={handleChange} />
        <input name="district" placeholder="District" value={form.district} onChange={handleChange} />
        <input name="mandal" placeholder="Mandal" value={form.mandal} onChange={handleChange} />

        <button type="submit">Submit Query</button>
      </form>
    </div>
  );
}
