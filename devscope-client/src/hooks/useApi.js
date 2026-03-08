import { useState, useCallback } from 'react';

export const useApi = (apiFunc) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const execute = useCallback(async (...args) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await apiFunc(...args);
      // Our apiClient returns response.data directly
      setData(result.data || result);
      return result.data || result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, [apiFunc]);

  const reset = () => {
      setData(null);
      setError(null);
      setIsLoading(false);
  }

  return { data, error, isLoading, execute, reset };
};
