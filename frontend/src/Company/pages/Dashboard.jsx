import { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, ResponsiveContainer, Legend
} from "recharts";
import {
  Ship, Ticket, CalendarClock, Users
} from "lucide-react";

const CompanyDashboard = () => {
  const [stats, setStats] = useState({
    totalFerries: 0,
    totalBookings: 0,
    totalSchedule: 0,
    totalCancelledBookings: 0,
  });
  const [bookingDistribution, setBookingDistribution] = useState([]);
  const COLORS = ["#10B981", "#3B82F6", "#F97316", "#EC4899"];

  
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("companyToken");
        const [ferries, bookings, schedule, revenue] = await Promise.all([
          axios.get("http://localhost:5000/api/company/total-ferry", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get("http://localhost:5000/api/company/total-booking", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get("http://localhost:5000/api/company/total-schedule", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get("http://localhost:5000/api/company/total-cancel-booking", {
            headers: { Authorization: `Bearer ${token}` },
          })
        ]);

        setStats({
          totalFerries: ferries.data.ferryCount || 0,
          totalBookings: bookings.data.bookingCount || 0,
          totalSchedule: schedule.data.scheduleCount || 0,
          totalCancelledBookings: revenue.data.cancelBookingCount || 0,
        });
      } catch (err) {
        console.error("Company stats fetch error:", err);
      }
    };

    fetchStats();
  }, []);

  useEffect(() => {
    const fetchDistribution = async () => {
      try {
        const token = localStorage.getItem("companyToken");
        const res = await axios.get(
          "http://localhost:5000/api/company/booking-distribution",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setBookingDistribution(res.data);
      } catch (err) {
        console.error("Error fetching revenue distribution:", err);
      }
    };
    fetchDistribution();
  }, []);

  const chartData = [
    { name: "Ferries", value: stats.totalFerries },
    { name: "Schedules", value: stats.totalSchedule },
    { name: "Bookings", value: stats.totalBookings },
  ];

  const statsCards = [
    {
      label: "Total Ferries",
      value: stats.totalFerries,
      icon: <Ship className="text-indigo-500" size={20} />,
    },
    {
      label: "Total Schedules",
      value: stats.totalSchedule,
      icon: <CalendarClock className="text-amber-500" size={20} />,
    },
    {
      label: "Total Bookings",
      value: stats.totalBookings,
      icon: <Ticket className="text-rose-500" size={20} />,
    },
    {
      label: "Total Cancel Bookings",
      value: stats.totalCancelledBookings,
      icon: <Ticket className="text-rose-500" size={20} />,
    },
  ];

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-4xl font-bold text-center text-gray-800 mb-10">
        Company Dashboard
      </h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10">
        {statsCards.map((card, i) => (
          <div
            key={i}
            className="p-5 bg-white rounded-2xl shadow hover:shadow-md transition-all"
          >
            <div className="flex justify-between items-center">
              <div>
                <h4 className="text-sm text-gray-500">{card.label}</h4>
                <p className="text-3xl font-bold mt-2">{card.value}</p>
              </div>
              <div className="p-3 bg-indigo-100 rounded-full">
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h3 className="text-xl font-semibold mb-4">Summary Overview</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="4 4" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h3 className="text-xl font-semibold mb-4">Booking Distribution by Class</h3>
          {bookingDistribution.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={bookingDistribution}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                  label={({ name, value, percent }) =>
                    `${name}: ${value.toLocaleString()}`
                  }
                >
                  {bookingDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value.toLocaleString()}`} />
                <Legend layout="horizontal" verticalAlign="bottom" align="center" />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-gray-500">Loading revenue distribution...</p>
          )}
        </div>
      </div>

     
      {/* <div className="mt-12 bg-white p-6 rounded-2xl shadow">
        <h3 className="text-2xl font-semibold mb-4">Recent Company Logs</h3>
        <ul className="text-sm text-gray-600 space-y-2">
          <li>🚀 Ferry <b>Sea Breeze</b> was added - Aug 6</li>
          <li>🗓 Schedule updated for <b>Ocean Star</b> - Aug 5</li>
          <li>🎟 Booking count crossed <b>1000</b> for July</li>
          <li>✅ Company profile verified by admin</li>
        </ul>
      </div> */}
    </div>
  );
};

export default CompanyDashboard;
