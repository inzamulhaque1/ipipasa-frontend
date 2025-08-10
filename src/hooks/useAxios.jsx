import axios from 'axios';
import { useEffect, useState } from 'react';

const useAxios = (endpoint) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false); // initially false
  const [error, setError] = useState(null);

  const baseURL = import.meta.env.VITE_BASE_API_URL;

  useEffect(() => {
    if (!endpoint && endpoint !== '') return; // prevent infinite calls

    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${baseURL}${endpoint}`);
        setData(res.data?.data);
        setError(null);
      } catch (err) {
        setError(err);
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [endpoint, baseURL]);

  return { data, loading, error };
};

export default useAxios;
