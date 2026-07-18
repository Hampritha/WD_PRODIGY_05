import { useState } from "react";

function PostCard({ content }) {
  const [likes, setLikes] = useState(0);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);

  const addComment = () => {
    if (!comment.trim()) return;

    setComments([...comments, comment]);
    setComment("");
  };

  return (
    <div className="post-card">
      <h3>Hampritha M</h3>

      <p>{content}</p>

      <button
        className="like-btn"
        onClick={() => setLikes(likes + 1)}
      >
        ❤️ {likes}
      </button>

      <div className="comment-box">
        <input
          type="text"
          placeholder="Write a comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <button onClick={addComment}>
          Comment
        </button>
      </div>

      {comments.map((item, index) => (
        <p key={index} className="comment">
          💬 {item}
        </p>
      ))}
    </div>
  );
}

export default PostCard;