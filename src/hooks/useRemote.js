import { useEffect, useState } from "react";

export function useRemote(loader, deps) {
  const [state, setState] = useState({
    data: null,
    pending: true,
    failure: null,
  });

  useEffect(() => {
    const controller = new AbortController();
    setState({ data: null, pending: true, failure: null });

    loader(controller.signal)
      .then((data) => setState({ data, pending: false, failure: null }))
      .catch((err) => {
        if (err.name === "AbortError") return;
        setState({ data: null, pending: false, failure: err.message });
      });

    return () => controller.abort();
  }, deps);

  return state;
}
