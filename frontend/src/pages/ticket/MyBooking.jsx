import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import TopLayout from "../../layout/toppage/TopLayout";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import moment from "moment";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [downloadingId, setDownloadingId] = useState(null);
  const [cancelDialog, setCancelDialog] = useState({ open: false, bookingId: null });
  const navigate = useNavigate();

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    setError(null);
    const token = localStorage.getItem("token");

    if (!token) {
      setLoading(false);
      toast.error("Please log in to view your bookings.");
      navigate("/login");
      return;
    }

    try {
      const res = await axios.get("http://localhost:5000/api/my-bookings", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!Array.isArray(res.data)) {
        throw new Error("Unexpected response format.");
      }

      setBookings(res.data);
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 403) {
        toast.error("Session expired. Please log in again.");
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        setError("Failed to fetch bookings. Please try again later.");
      }
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      toast.error("Please log in to view your bookings.");
      navigate("/login");
    } else {
      fetchBookings();
    }
  }, [fetchBookings, navigate]);

  const handleRetry = () => {
    fetchBookings();
  };

  const downloadTicket = async (bookingId) => {
    try {
      setDownloadingId(bookingId);
      const token = localStorage.getItem("token");

      const response = await axios.get(
        `http://localhost:5000/api/ticket/${bookingId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
          responseType: "blob",
        }
      );

      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `ticket_${bookingId}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 403) {
        toast.error("Session expired. Please log in again.");
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        toast.error("Failed to download ticket.");
      }
    } finally {
      setDownloadingId(null);
    }
  };

  const confirmCancelBooking = (bookingId) => {
    setCancelDialog({ open: true, bookingId });
  };

  const cancelBooking = async () => {
    const bookingId = cancelDialog.bookingId;
    if (!bookingId) return;

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Please log in to cancel booking.");
        navigate("/login");
        return;
      }

      const res = await axios.put(
        `http://localhost:5000/api/cancel-booking/${bookingId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success(res.data.message || "Booking cancelled successfully");

      setBookings((prevBookings) =>
        prevBookings.map((b) =>
          b._id === bookingId ? { ...b, status: "Cancelled" } : b
        )
      );
    } catch (error) {
      if (error.response?.status === 401 || error.response?.status === 403) {
        toast.error("Session expired. Please log in again.");
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        toast.error(error.response?.data?.error || "Failed to cancel booking.");
      }
    } finally {
      setCancelDialog({ open: false, bookingId: null });
    }
  };

  // Check if ferry start time is less than 5 hours from now
  const isWithin5Hours = (booking) => {
    if (!booking.scheduleId) return false;

    let ferryStartDateTime = null;

    if (booking.scheduleId.tripType === "one-way") {
      if (booking.scheduleId.departureDate && booking.scheduleId.arrivalTime) {
        const departureDate = new Date(booking.scheduleId.departureDate);
        const [hours, minutes] = booking.scheduleId.arrivalTime.split(":");
        ferryStartDateTime = new Date(departureDate);
        ferryStartDateTime.setHours(parseInt(hours, 10), parseInt(minutes, 10), 0, 0);
      }
    } else if (booking.scheduleId.tripType === "round-trip") {
      if (booking.scheduleId.returnDate && booking.scheduleId.returnTime) {
        const returnDate = new Date(booking.scheduleId.returnDate);
        const [hours, minutes] = booking.scheduleId.returnTime.split(":");
        ferryStartDateTime = new Date(returnDate);
        ferryStartDateTime.setHours(parseInt(hours, 10), parseInt(minutes, 10), 0, 0);
      }
    }

    if (!ferryStartDateTime) return false;

    const now = new Date();
    const timeDifference = ferryStartDateTime - now;
    const hoursDifference = timeDifference / (1000 * 60 * 60);

    // If ferry starts in less than 5 hours, cancellation is not available
    return hoursDifference < 5;
  };

  return (
    <div className="w-full space-y-6 pb-16">
      <TopLayout
        bgimg="https://videos.pexels.com/video-files/3994031/3994031-uhd_2560_1440_30fps.mp4"
        title="My Bookings"
      />
      {loading ? (
        <p className="text-center text-lg">Loading bookings...</p>
      ) : error ? (
        <div className="text-red-600 text-center">
          <p>{error}</p>
          <button
            onClick={handleRetry}
            className="mt-2 bg-blue-500 text-white px-4 py-2 rounded"
          >
            Retry
          </button>
        </div>
      ) : bookings.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">No bookings found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {bookings.map((booking) => (
            <div
              key={booking._id}
              className="p-6 bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <h2 className="text-lg font-semibold text-gray-800 mb-2">
                {booking.ferryId?.name || "Unknown Ferry"}
              </h2>
              <div className="text-sm text-gray-600 space-y-1">
                <p>
                  <span className="font-medium">Seat :</span>{" "}
                  {Array.isArray(booking.seatNumbers) && booking.seatNumbers.length > 0
                    ? booking.seatNumbers.join(", ")
                    : "N/A"}
                </p>

                <p>
                  <span className="font-medium">From:</span>{" "}
                  {booking.scheduleId?.from || "N/A"}
                </p>
                <p>
                  <span className="font-medium">To:</span>{" "}
                  {booking.scheduleId?.to || "N/A"}
                </p>
                <p>
                  <span className="font-medium">Trip Type:</span>{" "}
                  {booking.scheduleId?.tripType || "N/A"}
                </p>
                {booking.scheduleId?.tripType === "one-way" ? (
                  <>
                    <p>
                      <span className="font-medium">Departure Date:</span>{" "}
                      {booking.scheduleId?.departureDate
                        ? new Date(
                          booking.scheduleId.departureDate
                        ).toLocaleDateString("en-IN")
                        : "N/A"}
                    </p>
                    <p>
                      <span className="font-medium">Arrival Time:</span>{" "}
                      {booking.scheduleId?.arrivalTime
                        ? moment(
                          booking.scheduleId.arrivalTime,
                          "HH:mm"
                        ).format("hh:mm A")
                        : "N/A"}
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      <span className="font-medium">Return Date:</span>{" "}
                      {booking.scheduleId?.returnDate
                        ? new Date(
                          booking.scheduleId.returnDate
                        ).toLocaleDateString("en-IN")
                        : "N/A"}
                    </p>
                    <p>
                      <span className="font-medium">Return Time:</span>{" "}
                      {booking.scheduleId?.returnTime
                        ? moment(
                          booking.scheduleId.returnTime,
                          "HH:mm"
                        ).format("hh:mm A")
                        : "N/A"}
                    </p>
                  </>
                )}
                <p>
                  <span className="font-medium">Total:</span> ₹
                  {booking.totalAmount || 0}
                </p>
                <p>
                  <span className="font-medium">Status:</span>{" "}
                  <span
                    className={
                      booking.status === "Cancelled"
                        ? "text-red-500 font-semibold"
                        : "text-green-600 font-semibold"
                    }
                  >
                    {booking.status}
                  </span>
                </p>
              </div>

              {/* Buttons */}
              <div className="mt-4 space-y-2">
                <button
                  onClick={() => downloadTicket(booking._id)}
                  className="w-full bg-gradient-to-r from-sky-300 to-sky-400 hover:from-sky-400 hover:to-sky-500 text-white font-bold py-3 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={
                    downloadingId === booking._id || booking.status === "Cancelled"
                  }
                >
                  {downloadingId === booking._id
                    ? "Downloading..."
                    : "Download E-Ticket"}
                </button>

                {booking.status !== "Cancelled" && (
                  <button
                    onClick={() => {
                      if (isWithin5Hours(booking)) {
                        toast.error("Cancellation is not available. Ferry starts within 5 hours.");
                        return;
                      }
                      confirmCancelBooking(booking._id);
                    }}
                    disabled={isWithin5Hours(booking)}
                    className={`w-full bg-gradient-to-r from-red-400 to-red-500 hover:from-red-500 hover:to-red-600 text-white font-bold py-3 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105 ${
                      isWithin5Hours(booking)
                        ? "opacity-50 cursor-not-allowed hover:scale-100"
                        : ""
                    }`}
                    title={
                      isWithin5Hours(booking)
                        ? "Cancellation not available. Ferry starts within 5 hours."
                        : ""
                    }
                  >
                    Cancel Booking
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
      {cancelDialog.open && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full text-center">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Confirm Cancellation
            </h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to cancel this booking?
            </p>

            <div className="flex justify-center gap-3 mt-4">
              <button
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md transition"
                onClick={cancelBooking}
              >
                Yes, Cancel
              </button>
              <button
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition"
                onClick={() => setCancelDialog({ open: false, bookingId: null })}
              >
                No, Go Back
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default MyBookings;
