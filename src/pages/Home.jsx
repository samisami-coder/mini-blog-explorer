import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section>
      <h1>Bienvenue sur MiniBlog Explorer</h1>
      <p>
        Consultez des articles, découvrez leurs auteurs et gardez vos articles
        préférés dans vos favoris.
      </p>

      <p>
        <Link to="/articles">Découvrir les articles</Link>
        {" | "}
        <Link to="/auteurs">Voir les auteurs</Link>
      </p>
    </section>
  );
}