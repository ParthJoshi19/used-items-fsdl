/* eslint-disable react-refresh/only-export-components */
import { createContext, useMemo, useState } from "react";
import { fetchBuyerAppointments } from "../services/appointmentService";

export const AppointmentContext = createContext(null);

export const AppointmentProvider = ({ children }) => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadBuyerAppointments = async () => {
    setLoading(true);
    try {
      const { data } = await fetchBuyerAppointments();
      setAppointments(data.data || []);
    } finally {
      setLoading(false);
    }
  };

  const value = useMemo(
    () => ({ appointments, loading, loadBuyerAppointments }),
    [appointments, loading]
  );

  return <AppointmentContext.Provider value={value}>{children}</AppointmentContext.Provider>;
};
