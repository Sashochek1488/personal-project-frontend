import { useEffect, useState } from "react";

export default function useFetch(request, deps) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0); 

  useEffect(() => {
    let cancelled = false; 

    setLoading(true);
    setError("");

    request()
      .then((result) => {
        if (!cancelled) {
          setData(result);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [...deps, attempt]);

  function retry() {
    setAttempt(attempt + 1);
  }

  return { data, loading, error, retry };
}


