import { useEffect, useState } from "react";
import { fetchSellerAppointments } from "../services/appointmentService";
import { updateAppointmentStatus } from "../services/appointmentService";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import Loader from "../components/Loader";
import { MapPin, Wallet, Calendar, Clock, CheckCircle, XCircle } from "lucide-react";

const SellerAppointmentsPage = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    setLoading(true);
    setError("");

    try {
      const { data } = await fetchSellerAppointments();
      setAppointments(data.data || []);
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Failed to load appointments");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (appointmentId, newStatus) => {
    setUpdatingId(appointmentId);

    try {
      await updateAppointmentStatus(appointmentId, { status: newStatus });
      setAppointments((prev) =>
        prev.map((apt) =>
          apt._id === appointmentId ? { ...apt, status: newStatus } : apt
        )
      );
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Failed to update appointment");
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) return <Loader />;

  if (error) {
    return (
      <section className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-rose-700">
        {error}
      </section>
    );
  }

  if (appointments.length === 0) {
    return (
      <Card className="text-center">
        <CardContent className="py-12">
          <p className="text-slate-600">No appointment requests yet</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <section className="space-y-4">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Appointment Requests</h1>
        <p className="text-slate-600">Review and manage buyer appointment requests</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {appointments.map((appointment) => (
          <Card key={appointment._id} className="overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <CardTitle className="text-lg">
                    {appointment.itemId?.title}
                  </CardTitle>
                  <p className="text-sm text-slate-600">
                    Buyer: {appointment.buyerId?.name}
                  </p>
                </div>
                <Badge variant={appointment.status}>
                  {appointment.status}
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-3">
              <div className="space-y-2">
                <p className="flex items-center gap-2 text-slate-700">
                  <MapPin className="h-4 w-4" />
                  {appointment.itemId?.location}
                </p>
                <p className="flex items-center gap-2 text-slate-700">
                  <Wallet className="h-4 w-4" />
                  Rs. {appointment.itemId?.price}
                </p>
              </div>

              <div className="space-y-2 border-t border-slate-200 pt-3">
                <p className="flex items-center gap-2 text-sm text-slate-600">
                  <Calendar className="h-4 w-4" />
                  {new Date(appointment.appointmentDate).toLocaleDateString()}
                </p>
                <p className="flex items-center gap-2 text-sm text-slate-600">
                  <Clock className="h-4 w-4" />
                  {appointment.appointmentTime}
                </p>
              </div>

              {appointment.notes && (
                <div className="border-t border-slate-200 pt-3">
                  <p className="text-xs font-medium text-slate-600">Buyer Notes:</p>
                  <p className="mt-1 text-sm text-slate-700">
                    {appointment.notes}
                  </p>
                </div>
              )}

              <div className="border-t border-slate-200 pt-3">
                <p className="text-xs text-slate-500">
                  {appointment.buyerId?.phone || appointment.buyerId?.email}
                </p>
              </div>

              {appointment.status === "pending" && (
                <div className="flex gap-2 border-t border-slate-200 pt-3">
                  <Button
                    size="sm"
                    variant="accent"
                    disabled={updatingId === appointment._id}
                    onClick={() =>
                      handleStatusUpdate(appointment._id, "accepted")
                    }
                    className="flex-1 gap-1"
                  >
                    <CheckCircle className="h-4 w-4" />
                    Accept
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    disabled={updatingId === appointment._id}
                    onClick={() =>
                      handleStatusUpdate(appointment._id, "rejected")
                    }
                    className="flex-1 gap-1"
                  >
                    <XCircle className="h-4 w-4" />
                    Reject
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default SellerAppointmentsPage;
