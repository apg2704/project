import React, { useContext, useState } from "react";
import "./PostServiceForm.css";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { CityContext } from "../../context/CityContext";

const PostServiceForm = () => {
  const { setCity } = useContext(CityContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    salary: "",
    location: "",
    postedBy: "",
    contact: "",
    date: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    toast.info("Submitting service...", { autoClose: 1500 });

    try {
      const res = await axios.post("http://localhost:3002/addService", formData, {
        withCredentials: true,
      });

      toast.success(res.data.message || "Service posted successfully! 🎉", {
        autoClose: 2500,
        onClose: () => {
          // ✅ Save city in context
          setCity(formData.location);

          // ✅ Navigate after toast disappears
          navigate(`/services/${formData.location}`);
        },
      });

      // ✅ Reset form after successful submit
      setFormData({
        title: "",
        description: "",
        salary: "",
        location: "",
        postedBy: "",
        contact: "",
        date: "",
      });

    } catch (error) {
      if (error.response?.status === 401) {
        toast.error(error.response.data.error || "You must be logged in first!", {
          autoClose: 2500,
          onClose: () => navigate("/login"),
        });
      } else {
        toast.error("Failed to post service!");
      }
    }
  };

  return (
    <div className="form-container">
      <h2>Post a Service</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Service Title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Service Description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="salary"
          placeholder="Salary / Pay (e.g., ₹10,000/month)"
          value={formData.salary}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="location"
          placeholder="Location (City)"
          value={formData.location}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="postedBy"
          placeholder="Posted By (Company / Person)"
          value={formData.postedBy}
          onChange={handleChange}
        />

        <input
          type="tel"
          name="contact"
          placeholder="Contact Number"
          value={formData.contact}
          onChange={handleChange}
          pattern="^[0-9]{10}$"
          title="Enter a 10-digit phone number"
          required
        />

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <button type="submit">Post Service</button>
      </form>
    </div>
  );
};

export default PostServiceForm;
