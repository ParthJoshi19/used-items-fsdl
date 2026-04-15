/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useMemo, useState } from "react";
import { fetchItems } from "../services/itemService";

export const ItemContext = createContext(null);

export const ItemProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadItems = useCallback(async (params) => {
    setLoading(true);
    try {
      const { data } = await fetchItems(params);
      setItems(data.data || []);
    } finally {
      setLoading(false);
    }
  }, []);

  const value = useMemo(() => ({ items, loading, loadItems }), [items, loading, loadItems]);

  return <ItemContext.Provider value={value}>{children}</ItemContext.Provider>;
};
