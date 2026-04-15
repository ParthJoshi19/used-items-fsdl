import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchItems } from "../services/itemService";
import { fetchSellerAppointments } from "../services/appointmentService";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import Loader from "../components/Loader";
import {
  ShoppingBag,
  Clock,
  CheckCircle,
  AlertCircle,
  Calendar,
  Plus,
} from "lucide-react";

const SellerDashboard = () => {
  const [items, setItems] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError("");

    try {
      const [itemsRes, appointmentsRes] = await Promise.all([
        fetchItems({ limit: 100 }),
        fetchSellerAppointments(),
      ]);

      setItems(itemsRes.data.data || []);
      setAppointments(appointmentsRes.data.data || []);
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  const stats = {
    totalItems: items.length,
    approvedItems: items.filter((i) => i.status === "approved").length,
    pendingItems: items.filter((i) => i.status === "pending").length,
    rejectedItems: items.filter((i) => i.status === "rejected").length,
    pendingAppointments: appointments.filter(
      (a) => a.status === "pending"
    ).length,
  };

  return (
    <div className="space-y-6">
      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-rose-700">
          {error}
        </div>
      )}

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Seller Dashboard</h1>
        <p className="text-slate-600">Manage your listings and appointments</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Total Listings</p>
                <p className="text-2xl font-bold text-slate-900">
                  {stats.totalItems}
                </p>
              </div>
              <ShoppingBag className="h-8 w-8 text-slate-400" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Approved</p>
                <p className="text-2xl font-bold text-emerald-600">
                  {stats.approvedItems}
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
                  {stats.pendingItems}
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
                <p className="text-sm text-slate-600">Rejected</p>
                <p className="text-2xl font-bold text-rose-600">
                  {stats.rejectedItems}
                </p>
              </div>
              <AlertCircle className="h-8 w-8 text-rose-400" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Requests</p>
                <p className="text-2xl font-bold text-blue-600">
                  {stats.pendingAppointments}
                </p>
              </div>
              <Calendar className="h-8 w-8 text-blue-400" />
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
          <Link to="/seller/items/add">
            <Button variant="accent" className="gap-2">
              <Plus className="h-4 w-4" />
              Add New Item
            </Button>
          </Link>
          <Link to="/seller/items">
            <Button variant="secondary">Manage Items</Button>
          </Link>
          <Link to="/seller/appointments">
            <Button variant="secondary">View Appointments</Button>
          </Link>
        </CardContent>
      </Card>

      {/* Recent Listings */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">Recent Listings</h2>
          <Link to="/seller/items">
            <span className="text-sm text-emerald-600 hover:underline">
              View All →
            </span>
          </Link>
        </div>
        {items.length === 0 ? (
          <Card className="text-center">
            <CardContent className="py-8">
              <p className="text-slate-600">No listings yet</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {items.slice(0, 6).map((item) => (
              <Card key={item._id}>
                <div className="aspect-16/10 overflow-hidden bg-slate-100">
                  <img
                    src={
                      item.images?.[0] ||
                      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b"
                    }
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <CardContent className="pt-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <Badge variant={item.status}>{item.status}</Badge>
                  </div>
                  <p className="text-sm text-slate-600 mb-3">{item.category}</p>
                  <p className="text-lg font-bold text-slate-900">
                    Rs. {item.price}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Pending Appointments */}
      {stats.pendingAppointments > 0 && (
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">
              Pending Appointment Requests
            </h2>
            <Link to="/seller/appointments">
              <span className="text-sm text-emerald-600 hover:underline">
                View All →
              </span>
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {appointments
              .filter((a) => a.status === "pending")
              .slice(0, 4)
              .map((appointment) => (
                <Card key={appointment._id}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">
                      {appointment.itemId?.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <p className="text-slate-600">
                      <strong>Buyer:</strong> {appointment.buyerId?.name}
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
                  </CardContent>
                </Card>
              ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default SellerDashboard;
