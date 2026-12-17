import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  return (
    <article>
      <h2>{post.title}</h2>
      <p>{post.body.slice(0, 100)}...</p>
      <Link to={"/articles/" + post.id}>Lire la suite</Link>
    </article>
  );
}