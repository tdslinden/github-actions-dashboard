import { useEffect, useState } from 'react';
import { fetchRunners } from '@/api/runners';
import type { Runner } from '@/types/runner';

const POLL_INTERVAL = 30000;

export function useRunnerData() {
  const [runners, setRunners] = useState<Runner[]>([]);
  const [supported, setSupported] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  useEffect(() => {
    const load = () =>
      fetchRunners()
        .then((data) => {
          setSupported(data !== null);
          setRunners(data ?? []);
          setLastUpdated(new Date());
          setError(null);
        })
        .catch((err) => {
          // fetch throws a TypeError when it gets no response at all
          if (err instanceof TypeError) setError("Can't reach the backend.");
          else setError(err instanceof Error ? err.message : 'Unknown error');
        })
        .finally(() => setLoading(false));

    load();
    const interval = setInterval(() => {
      if (!document.hidden) load();
    }, POLL_INTERVAL);

    return () => clearInterval(interval);
  }, []);

  return { runners, supported, loading, error, lastUpdated };
}
