import { useState } from "react";
import { useGetPostsQuery, useAddPostMutation, useDeletePostMutation } from "../services/api";

export default function Home() {

  const { data, isLoading, isError, error, refetch } = useGetPostsQuery();
  const [addPost, { isLoading: isAdding }] = useAddPostMutation();
  const [deletePost] = useDeletePostMutation();
  const [title, setTitle] = useState("");

  
    if (isLoading) return <p>Loading…</p>;
    if (isError) return <pre>Error: {JSON.stringify(error)}</pre>;

  return (
 <section>
      <h1>Posts</h1>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          if (!title.trim()) return;
          await addPost({ title, body: "example body" });
          setTitle("");
        }}
      >
        <input
          placeholder="New post title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button disabled={isAdding}>Add</button>
      </form>

      <button onClick={() => refetch()}>Refetch</button>

      <ul>
        {data?.slice(0, 10).map((p) => (
          <li key={p.id} style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span>{p.title}</span>
            <button onClick={() => deletePost(p.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
