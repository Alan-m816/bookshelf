import { useState } from "react";
import BookCard from "../components/BookCard";
import Footer from "../components/Footer";
import Navbar from "./Navbar";
import "./homepage.css";

const books = [
  { id: 1, title: "Atomic Habits", author: "James Clear", coverImage: "https://m.media-amazon.com/images/I/81wgcld4wxL._AC_UF1000,1000_QL80_.jpg" },
  { id: 2, title: "The Alchemist", author: "Paulo Coelho", coverImage: "https://m.media-amazon.com/images/I/71aFt4+OTOL._AC_UF1000,1000_QL80_.jpg" },
  { id: 3, title: "Rich Dad Poor Dad", author: "Robert T. Kiyosaki", coverImage: "https://m.media-amazon.com/images/I/91VokXkn8hL._AC_UF1000,1000_QL80_.jpg" },
  { id: 4, title: "The Subtle Art of Not Giving a F*ck", author: "Mark Manson", coverImage: "https://m.media-amazon.com/images/I/71QKQ9mwV7L._AC_UF1000,1000_QL80_.jpg" },
  { id: 5, title: "Ikigai: The Japanese Secret to a Long and Happy Life", author: "Héctor García & Francesc Miralles", coverImage: "https://m.media-amazon.com/images/I/81l3rZK4lnL._AC_UF1000,1000_QL80_.jpg" },
  { id: 6, title: "Think and Grow Rich", author: "Napoleon Hill", coverImage: "https://m.media-amazon.com/images/I/71UypkUjStL._AC_UF1000,1000_QL80_.jpg" },
  { id: 7, title: "Deep Work", author: "Cal Newport", coverImage: "https://m.media-amazon.com/images/I/71g2ednj0JL._AC_UF1000,1000_QL80_.jpg" },
  { id: 8, title: "Can’t Hurt Me", author: "David Goggins", coverImage: "https://m.media-amazon.com/images/I/81MRUo3Fd3L._AC_UF1000,1000_QL80_.jpg" },
  { id: 9, title: "The Power of Now", author: "Eckhart Tolle", coverImage: "https://m.media-amazon.com/images/I/71X3fGd1KGL._AC_UF1000,1000_QL80_.jpg" },
  { id: 10, title: "Meditations", author: "Marcus Aurelius", coverImage: "https://m.media-amazon.com/images/I/81WojUxbbFL._AC_UF1000,1000_QL80_.jpg" },
  { id: 11, title: "The 48 Laws of Power", author: "Robert Greene", coverImage: "https://m.media-amazon.com/images/I/91OINeHnJGL._AC_UF1000,1000_QL80_.jpg" },
  { id: 12, title: "How to Win Friends and Influence People", author: "Dale Carnegie", coverImage: "https://m.media-amazon.com/images/I/71glvCwMYjL._AC_UF1000,1000_QL80_.jpg" },
  { id: 13, title: "The Psychology of Money", author: "Morgan Housel", coverImage: "https://m.media-amazon.com/images/I/81Lb75rUhLL._AC_UF1000,1000_QL80_.jpg" },
  { id: 14, title: "Start with Why", author: "Simon Sinek", coverImage: "https://m.media-amazon.com/images/I/71W1sWTa4sL._AC_UF1000,1000_QL80_.jpg" },
  { id: 15, title: "Sapiens: A Brief History of Humankind", author: "Yuval Noah Harari", coverImage: "https://m.media-amazon.com/images/I/713jIoMO3UL._AC_UF1000,1000_QL80_.jpg" },
  { id: 16, title: "Educated", author: "Tara Westover", coverImage: "https://m.media-amazon.com/images/I/81WojUxbbFL._AC_UF1000,1000_QL80_.jpg" },
  { id: 17, title: "Becoming", author: "Michelle Obama", coverImage: "https://m.media-amazon.com/images/I/81h2gWPTYJL._AC_UF1000,1000_QL80_.jpg" },
  { id: 18, title: "The Lean Startup", author: "Eric Ries", coverImage: "https://m.media-amazon.com/images/I/81-QB7nDh4L._AC_UF1000,1000_QL80_.jpg" },
  { id: 19, title: "Daring Greatly", author: "Brené Brown", coverImage: "https://m.media-amazon.com/images/I/81o8tEPcLHL._AC_UF1000,1000_QL80_.jpg" },
  { id: 20, title: "Man's Search for Meaning", author: "Viktor E. Frankl", coverImage: "https://m.media-amazon.com/images/I/71KbO8w9FPL._AC_UF1000,1000_QL80_.jpg" },
];


export default function HomePage() {
  const [search, setSearch] = useState("");

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    
    <div className="homepage">
      <Navbar />

      {/* Search bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search books by title or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Book grid */}
      <div className="book-grid">
        {filteredBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
