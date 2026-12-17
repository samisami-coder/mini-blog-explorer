import { useParams, Link } from "react-router-dom";
import { API_URL } from "../api";
import useFetch from "../hooks/useFetch";

export default function UserProfile() {
  const { id } = useParams();

  const {
    data: user,
    loading: userLoading,
    error: userError,
  } = useFetch(`${API_URL}/users/${id}`);

  const {
    data: posts,
    loading: postsLoading,
    error: postsError,
  } = useFetch(`${API_URL}/users/${id}/posts`);

  if (userLoading || postsLoading) return <p>Chargement...</p>;
  if (userError) return <p>{userError}</p>;
  if (postsError) return <p>{postsError}</p>;
  if (!user?.id) return <p>Auteur introuvable.</p>;

  return (
    <section>
      <h1>{user.name}</h1>
      <p>Email : {user.email}</p>
      <p>Ville : {user.address.city}</p>

      <h2>Articles de cet auteur</h2>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link to={"/articles/" + post.id}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}