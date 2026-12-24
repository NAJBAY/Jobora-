import { useEffect, useState } from 'react';
import { api } from './api.js';
import { FALLBACK_JOBS } from './data/fallback.js';

export function useJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [offline, setOffline] = useState(false);
  const reload = () => api('/jobs').then(d => { setJobs(d); setOffline(false); })
    .catch(() => { setJobs(FALLBACK_JOBS); setOffline(true); }).finally(() => setLoading(false));
  useEffect(() => { reload(); }, []);
  return { jobs, loading, offline, reload };
}
