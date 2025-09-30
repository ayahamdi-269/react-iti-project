import React from "react";
import { useAuth } from "../context/AuthContext";
import "../styles/BlogPage.css";
function BlogPage() {
  const { user } = useAuth(); 

  if (!user) {
    return (
      <div className="blog-page">
        <h1>Welcome to the Blog...</h1>
        <p>Please login to view the protected content.</p>
      </div>
    );
  }

  return (
    <div className="blog-page">
      <h1>Welcome to the Blog</h1>
      <p>Hello, {user.username}!</p>
      <p>This is your protected blog content.</p>
    </div>
  );
}

export default BlogPage;
