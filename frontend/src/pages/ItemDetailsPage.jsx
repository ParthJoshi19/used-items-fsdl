import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { MapPin, Wallet } from "lucide-react";
import Loader from "../components/Loader";
import { fetchItemById } from "../services/itemService";
import { Badge } from "../components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import BookAppointmentModal from "../components/BookAppointmentModal";
import useAuth from "../hooks/useAuth";

const ItemDetailsPage = () => {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(false);
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    const loadItem = async () => {
      setLoading(true);
      setError("");

      try {
        const { data } = await fetchItemById(id);
        setItem(data.data);
      } catch (apiError) {
        setError(apiError.response?.data?.message || "Failed to load item details.");
      } finally {
        setLoading(false);
      }
    };

    loadItem();
  }, [id]);

  if (loading) return <Loader />;

  if (error) {
    return (
      <section className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-rose-700">
        {error}
      </section>
    );
  }

  if (!item) return null;

  return (
    <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <Card className="overflow-hidden">
        <div className="aspect-16/10 overflow-hidden bg-slate-100">
          <img
            src={item.images?.[0] || "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b"}
            alt={item.title}
            className="h-full w-full object-cover"
          />
        </div>
      </Card>

      <Card>
        <CardHeader className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <CardTitle>{item.title}</CardTitle>
            <Badge variant={item.status}>{item.status}</Badge>
          </div>
          <p className="text-sm text-slate-600">{item.description}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          {successMessage && (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
              {successMessage}
            </div>
          )}

          <p className="flex items-center gap-2 text-slate-700">
            <MapPin className="h-4 w-4" />
            {item.location}
          </p>
          <p className="flex items-center gap-2 text-xl font-bold text-slate-900">
            <Wallet className="h-5 w-5" />
            Rs. {item.price}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            {isAuthenticated && user?.role === "buyer" ? (
              <Button
                variant="accent"
                onClick={() => setShowModal(true)}
              >
                Book Appointment
              </Button>
            ) : isAuthenticated ? (
              <span className="text-sm text-slate-600">
                Only buyers can book appointments
              </span>
            ) : (
              <Link to="/login">
                <Button variant="accent">Login to Book</Button>
              </Link>
            )}
            <Link to="/search">
              <Button variant="secondary">Back to Search</Button>
            </Link>
          </div>

          {showModal && (
            <BookAppointmentModal
              itemId={id}
              itemTitle={item.title}
              onClose={() => setShowModal(false)}
              onSuccess={() => {
                setSuccessMessage("Appointment booked successfully!");
                setShowModal(false);
                setTimeout(() => setSuccessMessage(""), 3000);
              }}
            />
          )}
        </CardContent>
      </Card>
    </section>
  );
};

export default ItemDetailsPage;
