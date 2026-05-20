import { doc, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import { mapConnection } from "../../lib/mappers/mapConnection";
import { db } from "../firebase/config";
import type { Connection } from "../types";

type UseConnectionResult = {
  connection: Connection | null;
  loading: boolean;
  error: Error | null;
};

type SnapshotState = {
  connectionId: string;
  connection: Connection | null;
  loading: boolean;
  error: Error | null;
};

const connectionNotInformedError = new Error("Conexão não informada.");

export function useConnection(
  connectionId: string | undefined,
): UseConnectionResult {
  const [snapshot, setSnapshot] = useState<SnapshotState | null>(null);

  useEffect(() => {
    if (!connectionId) {
      return;
    }

    const unsubscribe = onSnapshot(
      doc(db, "connections", connectionId),
      (docSnapshot) => {
        if (!docSnapshot.exists()) {
          setSnapshot({
            connectionId,
            connection: null,
            loading: false,
            error: new Error("Conexão não encontrada."),
          });
        } else {
          setSnapshot({
            connectionId,
            connection: mapConnection(docSnapshot.id, docSnapshot.data()),
            loading: false,
            error: null,
          });
        }
      },
      () => {
        setSnapshot({
          connectionId,
          connection: null,
          loading: false,
          error: new Error("Não foi possível carregar a conexão."),
        });
      },
    );

    return unsubscribe;
  }, [connectionId]);

  if (!connectionId) {
    return {
      connection: null,
      loading: false,
      error: connectionNotInformedError,
    };
  }

  if (!snapshot || snapshot.connectionId !== connectionId) {
    return {
      connection: null,
      loading: true,
      error: null,
    };
  }

  return {
    connection: snapshot.connection,
    loading: snapshot.loading,
    error: snapshot.error,
  };
}
