import {
  createSlice,
  createEntityAdapter,
  EntityState,
} from "@reduxjs/toolkit";

// 1. Define the shape of a single item
export interface Post {
  id: string;
  title: string;
  likes: number;
}

// 2. Create the Adapter
// createEntityAdapter → It gives you super-optimized CRUD operations for normalized data
const postsAdapter = createEntityAdapter<Post>();

// 3. Define Initial State
const initialState: EntityState<Post, string> = postsAdapter.getInitialState();

const postSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    addPost: postsAdapter.addOne,
    removePost: postsAdapter.removeOne,
    updatePost: postsAdapter.updateOne,
  },
});

// 4. Export Action
export const { addPost, removePost, updatePost } = postSlice.actions;

export const postsSelectors = postsAdapter.getSelectors(
  (state: any) => state.posts,
);

export default postSlice.reducer;
