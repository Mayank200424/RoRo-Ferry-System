// import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
// import { useState, useEffect } from "react";
// import { Toaster } from "react-hot-toast";
// import Navbar from "./components/navbar/Navbar";
// import Footer from "./components/footer/Footer";
// import Home from "./pages/home/Home";
// import About from "./pages/about/About";
// import Ticket from "./pages/ticket/Ticket";
// import NotFound from "./pages/notfound/NotFound";
// import Contact from "./pages/contact/Contact";
// import Login from "./pages/login/Login";
// import Register from "./pages/register/Register";
// import Terms from "./pages/Terms/TermsOfService";
// import ReviewPage from "./pages/review/ReviewPage";
// import FerrySelection from "./pages/ticket/FerrySelection";
// import BookingForm from "./pages/ticket/PassengerDetails";
// import Faq from "./pages/faq/Faq";
// import ForgotPassword from "./pages/forgetpassword/ForgetPassword";
// import OtpPage from "./pages/forgetpassword/OtpPage";
// import Profile from "./pages/profile/Profile";
// import Success from "./pages/payment/success";
// import Cancle from "./pages/payment/cancle";
// import Payment from "./component/Payment";
// import PaymentStatus from "./component/PaymentStatus";
// import MyBookings from "./pages/ticket/MyBooking";

// // Admin Pages
// import AdminLogin from "./Admin/pages/LoginPage";
// import Sidebar from "./Admin/components/Sidebar";
// import Dashboard from "./Admin/pages/Dashboard";
// import UsersPage from "./Admin/pages/UsersPage";
// import ShipManagement from "./Admin/pages/Ferry/ShipManagement";
// import ScheduleManagement from "./Admin/pages/Schedule/ScheduleManagement";
// import FeedbackManage from "./Admin/pages/FeedbackManage";
// import ContactManagement from "./Admin/pages/ContactManagement";
// import AddFerryForm from "./Admin/pages/Ferry/AddForm";
// import AddSchedule from "./Admin/pages/Schedule/AddSchedule";
// import AllBookings from "./Admin/pages/Booking";
// import "./index.css";

// const App = () => {
//   const userId = localStorage.getItem("userId");
//   return (

//     <Router>
//       <Toaster/>
//       <MainLayout />
//     </Router>
//   );
// }

// const MainLayout = () => {
//   const location = useLocation();
//   const [isAuthenticated, setIsAuthenticated] = useState(false);

//   useEffect(() => {
//     const token = localStorage.getItem("adminToken");
//     setIsAuthenticated(!!token);  
//   }, [location.pathname]);

//   const isAdminPage = location.pathname.startsWith("/admin") && location.pathname !== "/admin/login";

//   const hideLayout = ["/login", "/register", "/forgot-password", "/otp", "/admin/login"].includes(location.pathname);

//   return (
//     <div className="w-full flex min-h-screen bg-neutral-50">

//       {isAdminPage && isAuthenticated && <Sidebar />} 

//       <div className="flex-1 flex flex-col">

//         {!isAdminPage && !hideLayout && <Navbar />}
//         <Routes>
//           <Route path="/admin/login" element={<AdminLogin />} />
//           {isAuthenticated ? (
//             <>
//               <Route path="/admin/dashboard" element={<Dashboard />} />
//               <Route path="/admin/users" element={<UsersPage />} />
//               <Route path="/admin/ship" element={<ShipManagement />} />
//               <Route path="/admin/schedule" element={<ScheduleManagement />} />
//               <Route path="/admin/booking" element={<AllBookings />} />
//               <Route path="/admin/feedback" element={<FeedbackManage />} />
//               <Route path="/admin/contact" element={<ContactManagement />} />
//               <Route path="/admin/add-ferry" element={<AddFerryForm />} />
//               <Route path="/admin/add-schedule" element={<AddSchedule />} />

//             </>
//           ) : (
//             <Route path="*" element={<Navigate to="/admin/login" />} />
//           )}

//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/ticket" element={<Ticket />} />
//           <Route path="/contact" element={<Contact />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//           <Route path="/forgot-password" element={<ForgotPassword />} />
//           <Route path="/otp" element={<OtpPage />} />
//           <Route path="/profile" element={<Profile />} />
//           <Route path="/terms" element={<Terms />} />
//           <Route path="/ferry-selection/:id" element={<FerrySelection />} />
//           <Route path="/passenger-details" element={<BookingForm />} />
//           <Route path="/faq" element={<Faq />} />
//           <Route path="/review" element={<ReviewPage />} />
//           <Route path="/payment-success" element={<Success />} />
//           <Route path="/payment/cancle" element={<Cancle />} />
//           <Route path="/payment" element={<Payment />} />
//           <Route path="/paymentStatus" element={<PaymentStatus />} />
//           <Route path="/my-bookings" element={<MyBookings />} />
//           <Route path="*" element={<NotFound />} />
//         </Routes>

//         {!isAdminPage && !hideLayout && <Footer />}
//       </div>
//     </div>
//   );
// }

// export default App;

import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";
import { useState, useEffect } from "react";
import { Toaster } from "react-hot-toast";

// Layout Components
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";

// Public Pages
import Home from "./pages/home/Home";
import About from "./pages/about/About";
import Ticket from "./pages/ticket/Ticket";
import NotFound from "./pages/notfound/NotFound";
import Contact from "./pages/contact/Contact";
import Login from "./pages/login/Login";
import Register from "./pages/register/Register";
import Terms from "./pages/Terms/TermsOfService";
import ReviewPage from "./pages/review/ReviewPage";
import FerrySelection from "./pages/ticket/FerrySelection";
import BookingForm from "./pages/ticket/PassengerDetails";
import Faq from "./pages/faq/Faq";
import ForgotPassword from "./pages/forgetpassword/ForgetPassword";
import OtpPage from "./pages/forgetpassword/OtpPage";
import Profile from "./pages/profile/Profile";
import Success from "./pages/payment/success";
import Cancle from "./pages/payment/cancle";
import Payment from "./component/Payment";
import PaymentStatus from "./component/PaymentStatus";
import MyBookings from "./pages/ticket/MyBooking";

// Admin Pages
import AdminLogin from "./Admin/pages/LoginPage";
import Sidebar from "./Admin/components/Sidebar";
import Dashboard from "./Admin/pages/Dashboard";
import UsersPage from "./Admin/pages/UsersPage";
import FeedbackManage from "./Admin/pages/FeedbackManage";
import ContactManagement from "./Admin/pages/ContactManagement";
import AllBookings from "./Admin/pages/Booking";

// Company Pages
import CompanyLogin from "./Company/pages/LoginPage";
import CompanyRegister from "./Company/pages/RegisterPage";
import CompanyDashboard from "./Company/pages/Dashboard";
import CompanyBookings from "./Company/pages/Bookings";
import CompanyProfile from "./Company/pages/Profile";
import CompanySidebar from "./Company/components/Sidebar";
import AddFerryForm from "./Company/pages/Ferry/AddForm";
import ShipManagement from "./Company/pages/Ferry/ShipManagement";
import AddSchedule from "./Company/pages/Schedule/AddSchedule";
import ScheduleManagement from "./Company/pages/Schedule/ScheduleManagement";

import "./index.css";
import CompanyPage from "./Admin/pages/CompanyPage";

const App = () => {
  return (
    <Router>
      <Toaster />
      <MainLayout />
    </Router>
  );
};

const MainLayout = () => {
  const location = useLocation();
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [isCompanyAuthenticated, setIsCompanyAuthenticated] = useState(false);

  const isAdminPage =
    location.pathname.startsWith("/admin") &&
    location.pathname !== "/admin/login";

  const isCompanyPage =
    location.pathname.startsWith("/company") &&
    location.pathname !== "/company/login" &&
    location.pathname !== "/company/register";

  const hideLayout = [
    "/login",
    "/register",
    "/forgot-password",
    "/otp",
    "/admin/login",
    "/company/login",
    "/company/register",
  ].includes(location.pathname);

  useEffect(() => {
    const adminToken = localStorage.getItem("adminToken");
    const companyToken = localStorage.getItem("companyToken");
    setIsAdminAuthenticated(!!adminToken);
    setIsCompanyAuthenticated(!!companyToken);
  }, [location.pathname]);

  return (
    <div className="w-full flex min-h-screen bg-neutral-50">
      {isAdminPage && isAdminAuthenticated && <Sidebar />}
      {isCompanyPage && isCompanyAuthenticated && <CompanySidebar />}

      <div className="flex-1 flex flex-col">
        {!isAdminPage && !isCompanyPage && !hideLayout && <Navbar />}

        <Routes>
          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          {isAdminAuthenticated ? (
            <>
              <Route path="/admin/dashboard" element={<Dashboard />} />
              <Route path="/admin/users" element={<UsersPage />} />
              <Route path="/admin/company" element={<CompanyPage />} />
              <Route path="/admin/booking" element={<AllBookings />} />
              <Route path="/admin/feedback" element={<FeedbackManage />} />
              <Route path="/admin/contact" element={<ContactManagement />} />
            </>
          ) : (
            isAdminPage && <Route path="*" element={<Navigate to="/admin/login" />} />
          )}

          {/* Company Routes */}
          <Route path="/company/login" element={<CompanyLogin />} />
          <Route path="/company/register" element={<CompanyRegister />} />
          {isCompanyAuthenticated ? (
            <>
              <Route path="/company/dashboard" element={<CompanyDashboard />} />
              <Route path="/company/add-ferry" element={<AddFerryForm />} />
              <Route path="/company/ship" element={<ShipManagement />} />
              <Route path="/company/add-schedule" element={<AddSchedule />} />
              <Route path="/company/schedule" element={<ScheduleManagement />} />
              <Route path="/company/bookings" element={<CompanyBookings />} />
              <Route path="/company/profile" element={<CompanyProfile />} />
            </>
          ) : (
            isCompanyPage && <Route path="*" element={<Navigate to="/company/login" />} />
          )}

          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/ticket" element={<Ticket />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/otp" element={<OtpPage />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/ferry-selection/:id" element={<FerrySelection />} />
          <Route path="/passenger-details" element={<BookingForm />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/review" element={<ReviewPage />} />
          <Route path="/payment-success" element={<Success />} />
          <Route path="/payment/cancle" element={<Cancle />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/paymentStatus" element={<PaymentStatus />} />
          <Route path="/my-bookings" element={<MyBookings />} />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>

        {!isAdminPage && !isCompanyPage && !hideLayout && <Footer />}
      </div>
    </div>
  );
};

export default App;