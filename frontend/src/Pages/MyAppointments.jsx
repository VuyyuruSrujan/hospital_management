import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Context } from "../main";
import { toast } from "react-toastify";

const MyAppointments = () => {
  const { isAuthenticated } = useContext(Context);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) return;
    const fetchAppointments = async () => {
      setLoading(true);
      try {
        const { data } = await axios.get(
          "http://localhost:4000/api/v1/appointment/myappointments",
          { withCredentials: true }
        );
        setAppointments(data.appointments || []);
      } catch (err) {
        console.error("Failed to fetch appointments", err);
        const msg = err && err.response && err.response.data && err.response.data.message ? err.response.data.message : err.message;
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    };
    fetchAppointments();
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="container">
        <h2>My Appointments</h2>
        <p>Please login to view your appointments.</p>
      </div>
    );
  }

  return (
    <div className="container my-appointments-page">
      <h2>My Appointments</h2>
      {loading ? (
        <p>Loading...</p>
      ) : appointments.length === 0 ? (
        <p>No appointments found.</p>
      ) : (
        <div className="appointments-list">
          {appointments.map((a) => {
            const status = (a.status || "Pending").toLowerCase();
            // map backend statuses (accepted/rejected) to visual classes
            const statusClass =
              status === "accepted" ? "confirmed" : status === "rejected" ? "cancelled" : "pending";
            let dateStr = "-";
            try {
              dateStr = a.appointment_date ? new Date(a.appointment_date).toLocaleString() : "-";
            } catch (e) {
              dateStr = a.appointment_date || "-";
            }
            return (
              <div key={a._id} className="appointment-card">
                <div className="patient-info">
                  <p>
                    <strong>Patient:</strong> {a.firstName} {a.lastName}
                  </p>
                  <p>
                    <strong>Phone:</strong> {a.phone}
                  </p>
                  <p>
                    <strong>Email:</strong> {a.email}
                  </p>
                </div>
                <div className="meta">
                  <p>
                    <strong>Doctor:</strong> {a.doctor?.firstName} {a.doctor?.lastName}
                  </p>
                  <p>
                    <strong>Date:</strong> {dateStr}
                  </p>
                  <p>
                    <strong>Address:</strong> {a.address}
                  </p>
                  <p>
                    <strong>DOB:</strong> {a.dob ? new Date(a.dob).toLocaleDateString() : "-"}
                  </p>
                  <p>
                    <strong>Gender:</strong> {a.gender || "-"}
                  </p>
                </div>
                <div style={{ marginTop: 8 }} className={`status ${statusClass}`}>
                  {status.toUpperCase()}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyAppointments;
