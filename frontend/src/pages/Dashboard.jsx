import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchBuyerAppointments } from "../services/appointmentService";
import { fetchFavorites } from "../services/favoriteService";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import Loader from "../components/Loader";
import {
  Calendar,
  Heart,
  CheckCircle,
  Clock,
  Search,
} from "lucide-react";

const Dashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError("");

    try {
      const [appointmentsRes, favoritesRes] = await Promise.all([
        fetchBuyerAppointments(),
        fetchFavorites(),
      ]);

      setAppointments(appointmentsRes.data.data || []);
      setFavorites(favoritesRes.data.data || []);
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  const stats = {
    totalAppointments: appointments.length,
    acceptedAppointments: appointments.filter(
      (a) => a.status === "accepted"
    ).length,
    pendingAppointments: appointments.filter(
      (a) => a.status === "pending"
    ).length,
    totalFavorites: favorites.length,
  };

  return (
    <div className="space-y-6">
      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-rose-700">
          {error}
        </div>
      )}

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">My Dashboard</h1>
        <p className="text-slate-600">Manage your appointments and favorites</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Total Appointments</p>
                <p className="text-2xl font-bold text-slate-900">
                  {stats.totalAppointments}
                </p>
              </div>
              <Calendar className="h-8 w-8 text-slate-400" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Accepted</p>
                <p className="text-2xl font-bold text-emerald-600">
                  {stats.acceptedAppointments}
                </p>
              </div>
              <CheckCircle className="h-8 w-8 text-emerald-400" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Pending</p>
                <p className="text-2xl font-bold text-amber-600">
                  {stats.pendingAppointments}
                </p>
              </div>
              <Clock className="h-8 w-8 text-amber-400" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Favorites</p>
                <p className="text-2xl font-bold text-rose-600">
                  {stats.totalFavorites}
                </p>
              </div>
              <Heart className="h-8 w-8 text-rose-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Link to="/search">
            <Button variant="accent" className="gap-2">
              <Search className="h-4 w-4" />
              Browse Listings
            </Button>
          </Link>
          <Link to="/buyer/appointments">
            <Button variant="secondary">View Appointments</Button>
          </Link>
          <Link to="/buyer/favorites">
            <Button variant="secondary">View Favorites</Button>
          </Link>
        </CardContent>
      </Card>

      {/* Recent Appointments */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">
            Recent Appointments
          </h2>
          <Link to="/buyer/appointments">
            <span className="text-sm text-emerald-600 hover:underline">
              View All →
            </span>
          </Link>
        </div>
        {appointments.length === 0 ? (
          <Card className="text-center">
            <CardContent className="py-8">
              <p className="text-slate-600">No appointments booked yet</p>
              <Link to="/search" className="mt-4 block">
                <Button variant="accent">Browse Items</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {appointments.slice(0, 6).map((appointment) => (
              <Card key={appointment._id}>
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-base">
                      {appointment.itemId?.title}
                    </CardTitle>
                    <Badge variant={appointment.status}>
                      {appointment.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <p className="text-slate-600">
                    <strong>Seller:</strong> {appointment.sellerId?.name}
                  </p>
                  <p className="text-slate-600">
                    <strong>Date:</strong>{" "}
                    {new Date(
                      appointment.appointmentDate
                    ).toLocaleDateString()}
                  </p>
                  <p className="text-slate-600">
                    <strong>Time:</strong> {appointment.appointmentTime}
                  </p>
                  <p className="text-slate-900 font-bold text-base">
                    Rs. {appointment.itemId?.price}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Favorite Items */}
      {favorites.length > 0 && (
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">Saved Favorites</h2>
            <Link to="/buyer/favorites">
              <span className="text-sm text-emerald-600 hover:underline">
                View All →
              </span>
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {favorites.slice(0, 4).map((fav) => (
              <Card key={fav._id} className="overflow-hidden">
                <div className="aspect-16/10 overflow-hidden bg-slate-100">
                  <img
                    src={
                      fav.itemId?.images?.[0] ||
                      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b"
                    }
                    alt={fav.itemId?.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <CardContent className="pt-4">
                  <h3 className="font-semibold text-slate-900 mb-1">
                    {fav.itemId?.title}
                  </h3>
                  <p className="text-sm text-slate-600 mb-3">
                    {fav.itemId?.location}
                  </p>
                  <p className="text-lg font-bold text-slate-900 mb-3">
                    Rs. {fav.itemId?.price}
                  </p>
                  <Link to={`/items/${fav.itemId?._id}`}>
                    <Button variant="accent" size="sm" className="w-full">
                      View Item
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Dashboard;
