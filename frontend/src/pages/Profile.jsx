import { useState } from "react";
import api from "../api/client";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState(user || {});

  const save = async (event) => {
    event.preventDefault();
    const { data } = await api.put("/auth/profile", form);
    setUser(data.user);
    localStorage.setItem("user", JSON.stringify(data.user));
  };

  return (
    <section className="panel narrow">
      <h2>Profile</h2>
      <form className="form-stack" onSubmit={save}>
        <label>Name<input value={form.name || ""} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
        <label>Age<input type="number" value={form.age || ""} onChange={(e) => setForm({ ...form, age: e.target.value })} /></label>
        <label>Phone<input value={form.phone || ""} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
        {user.role === "doctor" && <label>Specialization<input value={form.specialization || ""} onChange={(e) => setForm({ ...form, specialization: e.target.value })} /></label>}
        <button className="primary-button">Save profile</button>
      </form>
    </section>
  );
};

export default Profile;
