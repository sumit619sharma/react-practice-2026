import { useState } from "react";
import "./Rating.css";

const TOTAL_STARS = 5;

export default function StarRating() {
  const [rating, setRating] = useState(0); // saved value
  const [hover, setHover] = useState(0);   // temporary value

  const handleClick = (value) => {
    // Toggle reset if same star clicked again
    if (value === rating) {
      setRating(0);
    } else {
      setRating(value);
    }
  };

  return (
    <div className="star-container">
      {[...Array(TOTAL_STARS)].map((_, index) => {
        const starValue = index + 1;
        const isActive = hover
          ? starValue <= hover
          : starValue <= rating;

        return (
          <span
            key={starValue}
            className={`star ${isActive ? "active" : ""}`}
            onClick={() => handleClick(starValue)}
            onMouseEnter={() => setHover(starValue)}
            onMouseLeave={() => setHover(0)}
          >
            ★
          </span>
        );
      })}
    </div>
  );
}
