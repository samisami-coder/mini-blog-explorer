import { useState } from "react";
import { API_URL } from "../api";
import useFetch from "../hooks/useFetch";
import PostCard from "../components/PostCard";

export default function PostsList() {
  const [search, setSearch] = useState("");

  const {
    data: posts,
    loading,
    error,
  } = useFetch(API_URL + "/posts");

  const filteredPosts = (posts ?? []).filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>{error}</p>;

  return (
    <>
      <input
        type="search"
        placeholder="Rechercher un article..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <p>{filteredPosts.length} article(s) trouvé(s)</p>

      <ul>
        {filteredPosts.map((post) => (
          <li key={post.id}>
            <PostCard post={post} />
          </li>
        ))}
      </ul>
    </>
  );
}