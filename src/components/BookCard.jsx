import { Star } from "lucide-react";
import { useState } from "react";

export default function BookCard({ book }) {
  const [liked, setLiked] = useState(false);
  const [reading, setReading] = useState(false);
  const [rating, setRating] = useState(0);

  return (
    <div className="book-card">
      <img src={book.coverImage} alt={book.title} />
      <h2>{book.title}</h2>
      <p>{book.author}</p>

      <button onClick={() => setLiked(!liked)} className={liked ? "liked" : ""}>
        {liked ? "❤️ Liked" : "🤍 Like"}
      </button>

      <button
        onClick={() => setReading(!reading)}
        className={reading ? "reading" : ""}
      >
        {reading ? "📖 Reading" : "I wanna read"}
      </button>

      <div className="stars">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={20}
            className={rating >= star ? "star active" : "star"}
            onClick={() => setRating(star)}
          />
        ))}
      </div>
    </div>
  );
}
