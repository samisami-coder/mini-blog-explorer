import { Link, useNavigate, useParams } from "react-router-dom";
import { API_URL } from "../api";
import useFetch from "../hooks/useFetch";
import { useFavorites } from "../context/FavoritesContext";

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();

  const {
    data: post,
    loading: postLoading,
    error: postError,
  } = useFetch(`${API_URL}/posts/${id}`);

  const {
    data: comments,
    loading: commentsLoading,
    error: commentsError,
  } = useFetch(`${API_URL}/posts/${id}/comments`);

  if (postLoading || commentsLoading) {
    return <p>Chargement...</p>;
  }

  if (postError) return <p>{postError}</p>;
  if (!post?.id) return <p>Article introuvable.</p>;
  if (commentsError) return <p>{commentsError}</p>;

  return (
    <article>
      <button onClick={() => navigate(-1)}>Retour</button>

      <button onClick={() => toggleFavorite(post)}>
        {isFavorite(post.id)
          ? "Retirer des favoris"
          : "Ajouter aux favoris"}
      </button>

      <h1>{post.title}</h1>
      <p>{post.body}</p>
      <Link to={"/auteurs/" + post.userId}>Voir l’auteur</Link>

      <h2>Commentaires ({comments.length})</h2>

      {comments.map((comment) => (
        <div key={comment.id}>
          <strong>{comment.email}</strong>
          <p>{comment.body}</p>
        </div>
      ))}
    </article>
  );
}