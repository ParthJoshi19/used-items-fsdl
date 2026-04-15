import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import ItemCard from "../components/ItemCard";
import Loader from "../components/Loader";
import useItems from "../hooks/useItems";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

const HomePage = () => {
  const navigate = useNavigate();
  const { items, loading, loadItems } = useItems();
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");

  useEffect(() => {
    loadItems({ limit: 8 });
  }, [loadItems]);

  const stats = useMemo(() => {
    const approved = items.filter((item) => item.status === "approved").length;
    return {
      listed: items.length,
      approved,
    };
  }, [items]);

  const onSubmit = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (keyword.trim()) params.set("keyword", keyword.trim());
    if (location.trim()) params.set("location", location.trim());
    navigate(`/search?${params.toString()}`);
  };

  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-emerald-100 bg-gradient-to-r from-emerald-200 via-lime-100 to-cyan-100 p-8 shadow-sm">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-emerald-800">Used Items Marketplace</p>
        <h1 className="max-w-2xl text-4xl font-black tracking-tight text-slate-900 md:text-5xl">
          Discover pre-owned deals and book meetings with confidence.
        </h1>
        <p className="mt-3 max-w-2xl text-slate-700">
          Browse verified sellers for cars, bikes, furniture, and electronics, then schedule appointments in seconds.
        </p>

        <form className="mt-6 grid gap-3 md:grid-cols-[1fr_1fr_auto]" onSubmit={onSubmit}>
          <Input
            placeholder="Search by title or description"
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />
          <Input
            placeholder="Filter by city"
            value={location}
            onChange={(event) => setLocation(event.target.value)}
          />
          <Button variant="accent" className="gap-2" type="submit">
            <Search className="h-4 w-4" />
            Search
          </Button>
        </form>

        <div className="mt-6 flex flex-wrap gap-3">
          <div className="rounded-xl bg-white/70 px-4 py-2 text-sm font-medium text-slate-800">
            Listings: {stats.listed}
          </div>
          <div className="rounded-xl bg-white/70 px-4 py-2 text-sm font-medium text-slate-800">
            Approved: {stats.approved}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Latest Listings</h2>
          <Button variant="ghost" onClick={() => navigate("/search")}>
            View all
          </Button>
        </div>

        {loading ? (
          <Loader />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.length ? (
              items.map((item) => <ItemCard key={item._id} item={item} />)
            ) : (
              <p className="text-sm text-slate-600">No items available yet.</p>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default HomePage;
