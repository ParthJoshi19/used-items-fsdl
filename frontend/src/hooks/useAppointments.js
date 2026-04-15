import { useContext } from "react";
import { AppointmentContext } from "../context/AppointmentContext";

const useAppointments = () => useContext(AppointmentContext);

export default useAppointments;
