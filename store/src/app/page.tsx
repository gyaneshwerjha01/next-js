"use client"; // Components using hooks must be client-side

import { useState } from "react";
import { nanoid } from "@reduxjs/toolkit";

// Import our custom tools (Brick 3)
import { useAppDispatch, useAppSelector } from "../lib/hooks";

// Import our Blueprint actions (Brick 1)
import {
  addPost,
  removePost,
  postsSelectors,
} from "../lib/features/posts/postsSlice";

export default function Page() {
  const dispatch = useAppDispatch();

  // READ: Get all posts using the automatic selector
  const posts = useAppSelector(postsSelectors.selectAll);

  const [text, setText] = useState("");

  const handleAdd = () => {
    dispatch(addPost({ id: nanoid(), title: text, likes: 0 }));
    setText("");
  };

  return (
    <div className="p-10 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">My Normalized Feed</h1>

      {/* Input Section */}
      <div className="flex gap-2 mb-6">
        <input
          className="border p-2 rounded flex-1"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 rounded hover:bg-blue-700"
        >
          Add
        </button>
      </div>

      {/* List Section */}
      <div className="space-y-3">
        {posts.map((post) => (
          <div
            key={post.id}
            className="border p-4 rounded shadow-sm flex justify-between"
          >
            <span>{post.title}</span>
            <button
              onClick={() => dispatch(removePost(post.id))}
              className="text-red-500 text-sm"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
