import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../api";

export default function NewPost() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim() || !body.trim()) {
      setMessage("Tous les champs sont obligatoires.");
      return;
    }

    setSending(true);
    setMessage("");

    try {
      const response = await fetch(API_URL + "/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          body,
          userId: 1,
        }),
      });

      if (!response.ok) {
        throw new Error("Échec de la création de l’article.");
      }

      const createdPost = await response.json();
      setMessage(`Article créé avec l’identifiant ${createdPost.id}.`);

      setTimeout(() => {
        void navigate("/articles");
      }, 1500);
    } catch (error) {
      setMessage(error.message || "Échec de l’envoi, réessayez.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section>
      <h1>Créer un article</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Titre"
        />

        <textarea
          value={body}
          onChange={(event) => setBody(event.target.value)}
          placeholder="Contenu"
        />

        <button type="submit" disabled={sending}>
          {sending ? "Envoi..." : "Publier"}
        </button>

        {message && <p>{message}</p>}
      </form>
    </section>
  );
}