import React, { useEffect, useState } from "react";
import axios from "axios";
import moment from "moment";

const MyBookings = () => {
  const [allBookings, setAllBookings] = useState([]);
  const [groupedBookings, setGroupedBookings] = useState({});

  // Filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDate, setFilterDate] = useState("");
  const [filterStatus, setFilterStatus] = useState("");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const token = localStorage.getItem("companyToken");
        const res = await axios.get("http://localhost:5000/api/company/bookings", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setAllBookings(res.data);
      } catch (err) {
        console.error("Company bookings fetch error:", err);
        alert("Failed to load bookings.");
      }
    };

    fetchBookings();
  }, []);

  // Apply filters whenever allBookings or filter states change
  useEffect(() => {
    let filtered = allBookings;

    // 1. Search Filter (Booking ID or Passenger Name)
    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase();
      filtered = filtered.filter((b) => {
        const bookingIdMatch = b._id.toLowerCase().includes(lowerSearch);
        const passengerMatch = b.passengers.some((p) =>
          `${p.firstName} ${p.lastName}`.toLowerCase().includes(lowerSearch)
        );
        return bookingIdMatch || passengerMatch;
      });
    }

    // 2. Date Filter (Departure or Return Date)
    if (filterDate) {
      filtered = filtered.filter((b) => {
        const schedule = b.scheduleId || {};
        const depDate = schedule.departureDate ? moment(schedule.departureDate).format("YYYY-MM-DD") : "";
        const retDate = schedule.returnDate ? moment(schedule.returnDate).format("YYYY-MM-DD") : "";
        return depDate === filterDate || retDate === filterDate;
      });
    }

    // 3. Status Filter
    if (filterStatus) {
      filtered = filtered.filter((b) => b.status === filterStatus);
    }

    // Group the filtered results
    const grouped = filtered.reduce((acc, booking) => {
      const ferryName = booking.ferryId?.name || "Unknown Ferry";
      if (!acc[ferryName]) acc[ferryName] = [];
      acc[ferryName].push(booking);
      return acc;
    }, {});

    setGroupedBookings(grouped);
  }, [allBookings, searchTerm, filterDate, filterStatus]);


  const formatDate = (dateStr) =>
    dateStr ? moment(dateStr).format("DD-MM-YYYY") : "N/A";
  const formatTime = (timeStr) =>
    timeStr ? moment(timeStr, "HH:mm").format("hh:mm A") : "N/A";

  const clearFilters = () => {
    setSearchTerm("");
    setFilterDate("");
    setFilterStatus("");
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-10">
        Bookings by Ferry
      </h1>

      {/* Filters Section */}
      <div className="bg-white p-4 rounded-lg shadow mb-8 flex flex-wrap gap-4 items-end">
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
          <input
            type="text"
            placeholder="Booking ID or Passenger Name"
            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="w-full sm:w-auto">
          <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
          <input
            type="date"
            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
          />
        </div>

        <div className="w-full sm:w-auto min-w-[150px]">
          <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select
            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="Booked">Booked</option>
            <option value="Cancelled">Cancelled</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <button
          onClick={clearFilters}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
        >
          Clear
        </button>
      </div>

      {Object.keys(groupedBookings).length === 0 ? (
        <p className="text-center text-gray-600">No bookings found matching your criteria.</p>
      ) : (
        Object.entries(groupedBookings).map(([ferryName, bookings]) => (
          <div key={ferryName} className="mb-10">
            <h2 className="text-2xl font-semibold text-purple-600 border-b pb-2 mb-4">
              {ferryName}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bookings.map((booking) => {
                const schedule = booking.scheduleId || {};
                const isReturnTrip = schedule.tripType === "round-trip";

                return (
                  <div
                    key={booking._id}
                    className="bg-white shadow-md p-5 rounded-lg border"
                  >
                    <p className="text-gray-700">
                      <strong>Booking ID:</strong> {booking._id}
                    </p>
                    <p className="text-gray-700">
                      <strong>From:</strong> {schedule.from || "N/A"}
                    </p>
                    <p className="text-gray-700">
                      <strong>To:</strong> {schedule.to || "N/A"}
                    </p>
                    <p className="text-gray-700">
                      <strong>Trip Type:</strong> {schedule.tripType || "N/A"}
                    </p>

                    {isReturnTrip ? (
                      <>
                        <p className="text-gray-700">
                          <strong>Return Date:</strong>{" "}
                          {formatDate(schedule.returnDate)}
                        </p>
                        <p className="text-gray-700">
                          <strong>Return Time:</strong>{" "}
                          {formatTime(schedule.returnTime)}
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="text-gray-700">
                          <strong>Departure Date:</strong>{" "}
                          {formatDate(schedule.departureDate)}
                        </p>
                        <p className="text-gray-700">
                          <strong>Departure Time:</strong>{" "}
                          {formatTime(schedule.arrivalTime)}
                        </p>
                      </>
                    )}

                    <p className="text-gray-700">
                      <strong>Class:</strong> {booking.className}
                    </p>
                    <p className="text-gray-700">
                      <strong>Category:</strong> {booking.category}
                    </p>
                    <p className="text-gray-700">
                      <strong>Seats:</strong>{" "}
                      {Array.isArray(booking.seatNumber)
                        ? booking.seatNumber.join(", ")
                        : booking.seatNumber}
                    </p>

                    <div className="mt-3">
                      <strong className="text-gray-800">Passengers:</strong>
                      <ul className="ml-5 list-disc text-gray-700">
                        {booking.passengers.map((p, index) => (
                          <li key={index}>
                            {p.firstName} {p.lastName} (Age: {p.age}, Gender:{" "}
                            {p.gender})
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-3">
                      <p className="text-gray-700">
                        <strong>Contact:</strong> {booking.contactNumber}
                      </p>
                      <p className="text-gray-700">
                        <strong>Proof:</strong> {booking.proofType} -{" "}
                        {booking.proofNumber}
                      </p>
                    </div>

                    <p className="mt-3 text-lg font-bold text-green-600">
                      Total: ₹{booking.totalAmount}
                    </p>

                    <p
                      className={`text-gray-700 ${booking.status === "Booked" ? "text-green-600" : "text-red-600"
                        }`}
                    >
                      Status: {booking.status}
                    </p>

                  </div>
                );
              })}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default MyBookings;
