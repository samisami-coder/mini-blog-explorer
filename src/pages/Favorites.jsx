import { useFavorites } from "../context/FavoritesContext";
import PostCard from "../components/PostCard";

export default function Favorites() {
  const { favorites } = useFavorites();

  if (favorites.length === 0) {
    return <p>Aucun favori pour le moment.</p>;
  }

  return (
    <section>
      <h1>Mes articles favoris</h1>

      {favorites.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </section>
  );
}