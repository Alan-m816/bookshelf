import { useState } from "react";
import API from "../api"; // your API setup
import "./addbook.css";

export default function AddBook() {
  const [form, setForm] = useState({
    title: "",
    author: "",
    description: "",
    coverImage: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/books", form); // backend endpoint
      alert("Book added successfully!");
      console.log(res.data);
      setForm({ title: "", author: "", description: "", coverImage: "" }); // reset form
    } catch (err) {
      console.error(err);
      alert("Failed to add book. Please try again.");
    }
  };

  return (
    <form className="addbook-form" onSubmit={handleSubmit}>
      <h2 className="addbook-title">Add a New Book</h2>
      
      <input
        className="addbook-input"
        type="text"
        placeholder="Book Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        required
      />

      <input
        className="addbook-input"
        type="text"
        placeholder="Author"
        value={form.author}
        onChange={(e) => setForm({ ...form, author: e.target.value })}
        required
      />

      <textarea
        className="addbook-textarea"
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <input
        className="addbook-input"
        type="text"
        placeholder="Cover Image URL"
        value={form.coverImage}
        onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
      />

      <button className="addbook-btn" type="submit">
        Add Book
      </button>
    </form>
  );
}
