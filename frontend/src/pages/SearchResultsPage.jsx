import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ItemCard from "../components/ItemCard";
import Loader from "../components/Loader";
import { fetchItems } from "../services/itemService";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";

const SearchResultsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState([]);

  const [keyword, setKeyword] = useState(searchParams.get("keyword") || "");
  const [location, setLocation] = useState(searchParams.get("location") || "");

  useEffect(() => {
    const runSearch = async () => {
      setLoading(true);
      try {
        const params = {
          keyword: searchParams.get("keyword") || undefined,
          location: searchParams.get("location") || undefined,
          limit: 24,
        };

        const { data } = await fetchItems(params);
        setItems(data.data || []);
      } catch {
        setItems([]);
      } finally {
        setLoading(false);
      }
    };

    runSearch();
  }, [searchParams]);

  const onSubmit = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (keyword.trim()) params.set("keyword", keyword.trim());
    if (location.trim()) params.set("location", location.trim());
    setSearchParams(params);
  };

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Search Listings</h1>
        <p className="mt-1 text-sm text-slate-600">Find matching used items by keyword and city.</p>

        <form className="mt-4 grid gap-3 md:grid-cols-[1fr_1fr_auto]" onSubmit={onSubmit}>
          <Input
            placeholder="Keyword"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />
          <Input
            placeholder="Location"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
          />
          <Button type="submit">Apply Filters</Button>
        </form>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.length ? (
            items.map((item) => <ItemCard key={item._id} item={item} />)
          ) : (
            <p className="text-sm text-slate-600">No matching listings found.</p>
          )}
        </div>
      )}
    </section>
  );
};

export default SearchResultsPage;
