const AppointmentCard = ({ appointment }) => {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="text-base font-semibold text-slate-900">{appointment?.itemId?.title || "Listing"}</h3>
      <p className="text-sm text-slate-600">Date: {appointment?.appointmentDate || "-"}</p>
      <p className="text-sm text-slate-600">Time: {appointment?.appointmentTime || "-"}</p>
      <p className="mt-1 text-sm font-medium text-slate-800">Status: {appointment?.status || "pending"}</p>
    </article>
  );
};

export default AppointmentCard;
