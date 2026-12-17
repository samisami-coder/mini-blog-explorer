import { Link } from "react-router-dom";
import { API_URL } from "../api";
import useFetch from "../hooks/useFetch";

export default function UsersList() {
  const {
    data: users,
    loading,
    error,
  } = useFetch(API_URL + "/users");

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>{error}</p>;

  return (
    <section>
      <h1>Auteurs</h1>

      {users.map((user) => (
        <article key={user.id}>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
          <p>Ville : {user.address.city}</p>
          <Link to={"/auteurs/" + user.id}>Voir le profil</Link>
        </article>
      ))}
    </section>
  );
}