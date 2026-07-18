import { useState } from "react";
import Navbar from "./components/Navbar";
import Profile from "./components/Profile";
import CreatePost from "./components/CreatePost";
import PostCard from "./components/PostCard";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([
    "Welcome to SocialSphere 🚀",
    "Building projects daily makes you better."
  ]);

  const addPost = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  return (
    <>
      <Navbar />

      <div className="container">
        <Profile />

        <CreatePost addPost={addPost} />

        {posts.map((post, index) => (
          <PostCard key={index} content={post} />
        ))}
      </div>
    </>
  );
}

export default App;