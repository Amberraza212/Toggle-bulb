import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [isOn, setIsOn] = useState(false); 
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);

  // Load comments from localStorage when app starts
  useEffect(() => {
    const savedComments = JSON.parse(localStorage.getItem("comments")) || [];
    setComments(savedComments);
  }, []);

  // Save comments to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("comments", JSON.stringify(comments));
  }, [comments]);

  // Toggle bulb
  const toggleBulb = () => {
    setIsOn(!isOn);
  };

  // Add new comment
  const handleAddComment = (e) => {
    e.preventDefault();
    if (comment.trim() !== "") {
      setComments([...comments, comment]);
      setComment("");
    }
  };

  return (
    <div className="app">
      <h1>💡 Bulb Toggle with Comments</h1>

      {/* Bulb Section */}
      <div className="bulb-container">
        <div className={`bulb ${isOn ? "on" : "off"}`}></div>
        <button onClick={toggleBulb}>
          {isOn ? "Turn OFF" : "Turn ON"}
        </button>
      </div>

      {/* Comment Box */}
      <form onSubmit={handleAddComment} className="comment-box">
        <input
          type="text"
          placeholder="Write a comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <button type="submit">Add Comment</button>
      </form>

      {/* Show Comments */}
      <div className="comments-list">
        <h3>Comments:</h3>
        {comments.length === 0 ? (
          <p>No comments yet</p>
        ) : (
          <ul>
            {comments.map((c, index) => (
              <li key={index}>{c}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;