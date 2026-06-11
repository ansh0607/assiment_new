const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

export const getFromCache = (key) => {
  try {
    const cached = localStorage.getItem(key);
    if (!cached) return null;

    const { data, timestamp } = JSON.parse(cached);
    const isExpired = Date.now() - timestamp > CACHE_DURATION;

    if (isExpired) {
      localStorage.removeItem(key);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Cache read error:', error);
    return null;
  }
};

export const setToCache = (key, data) => {
  try {
    const cacheData = {
      data,
      timestamp: Date.now()
    };
    localStorage.setItem(key, JSON.stringify(cacheData));
  } catch (error) {
    console.error('Cache write error:', error);
  }
};

export const clearCache = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error('Cache clear error:', error);
  }
};

export const clearAllCache = () => {
  try {
    localStorage.clear();
  } catch (error) {
    console.error('Cache clear all error:', error);
  }
};
