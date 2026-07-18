import { useState } from "react";

function CreatePost({ addPost }) {
  const [text, setText] = useState("");

  const handleSubmit = () => {
    if (!text.trim()) return;

    addPost(text);
    setText("");
  };

  return (
    <div className="create-post">
      <textarea
        placeholder="What's on your mind?"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={handleSubmit}>
        Post
      </button>
    </div>
  );
}

export default CreatePost;