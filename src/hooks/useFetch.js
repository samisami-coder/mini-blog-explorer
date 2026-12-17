import { useEffect, useState } from "react";

export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError(null);

    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Ressource introuvable (" + response.status + ")");
        }
        return response.json();
      })
      .then((result) => setData(result))
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      })
      .finally(() => {
  if (!controller.signal.aborted) {
    setLoading(false);
  }
});

    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}
