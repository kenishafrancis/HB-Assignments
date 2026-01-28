import { useState } from "react";
import { useNavigate } from "react-router-dom";

function BookingForm() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: ""
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    localStorage.setItem("booking", JSON.stringify(form));
    navigate("/confirm");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Booking Form</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} required /><br /><br />
        <input name="email" placeholder="Email" onChange={handleChange} required /><br /><br />
        <input name="mobile" placeholder="Mobile" onChange={handleChange} required /><br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default BookingForm;
