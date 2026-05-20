import { onSnapshot, type DocumentData, type Query } from "firebase/firestore";
import { useEffect, useState } from "react";

type UseFirestoreCollectionResult<T> = {
  data: T[];
  loading: boolean;
  error: Error | null;
};

export function useFirestoreCollection<T>(
  query: Query,
  mapDoc: (id: string, data: DocumentData) => T,
): UseFirestoreCollectionResult<T> {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      query,
      (snapshot) => {
        setData(snapshot.docs.map((doc) => mapDoc(doc.id, doc.data())));
        setLoading(false);
        setError(null);
      },
      () => {
        setError(new Error("Falha ao carregar dados."));
        setLoading(false);
      },
    );

    return unsubscribe;
  }, [query, mapDoc]);

  return { data, loading, error };
}
