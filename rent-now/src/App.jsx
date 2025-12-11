import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoutes from "./components/ProtectedRoutes";

// Public Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import PgFilterByCity from "./pages/PgFilterByCity";
import FAQPage from "./pages/FAQPage";
import PGDetails from "./pages/PGDetails";
import AuthOTP from "./pages/AuthOTP";
import Contact from "./pages/Contact";
import PaymentSuccess from "./pages/PaymentSuccess";
import PageNotFound from "./components/PageNotFound";

// Common Components (can be used in multiple places)
import Footer from "./components/Footer";
import StartRatingInput from "./components/StartRatingInput";
import CommentBox from "./components/CommentBox";
import ReviewList from "./components/ReviewList";
import ReviewSection from "./components/ReviewSection";

// Common Authenticated Pages (all roles: student, owner, admin)
import Notification from "./pages/Notification";
import BookingHistory from "./pages/BookingHistory";
import PaymentHistory from "./pages/PaymentHistory";
import UserSettings from "./pages/UserSettings";

// Student Pages
import UserDashboard from "./pages/UserDashboard";

// Owner Pages
import OwnerDashboard from "./pages/OwnerDashboard";
import AddNewPg from "./pages/AddNewPg";
import PGOwnerProfile from "./pages/PGOwnerProfile";
import AdminComplaints from "./pages/AdminComplaints";
import AdminQueries from "./pages/AdminQueries";

// Admin Pages
import AdminDashboard from "./pages/AdminDashboard";
import PGListings from "./pages/PGListings";
import UserListings from "./pages/UserListings";
import OwnerListings from "./pages/OwnerListing";
import DetailsOfPayment from "./pages/DetailsOfPayment";
import DetailsOfBooking from "./pages/DetailsOfBooking";
import AddFAQ from "./pages/AddFAQ";
import AboutUs from "./pages/AboutUs";
import PGRequest from "./pages/PGRequest";
import CollegeForm from "./pages/CollegeForm";
import UserComplaint from "./pages/UserComplaint";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 🌍 Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/pg-filter" element={<PgFilterByCity />} />
        <Route path="/frequently-ask-question" element={<FAQPage />} />
        <Route path="/pg-details/:id" element={<PGDetails />} />
        <Route path="/verify-otp" element={<AuthOTP />} />
        <Route path="/contactus" element={<Contact />} />
        <Route path="/payment-successfull" element={<PaymentSuccess />} />
        <Route path="/page-not-found" element={<PageNotFound />} />
        <Route path="/about-us" element ={<AboutUs/>} />
        <Route path="/complaint-form" element={<UserComplaint/>} />
        {/* 🔐 Common Routes (any logged-in user: admin, owner, student) */}
        <Route element={<ProtectedRoutes allowedRoles={["student", "owner", "admin"]} />}>
          <Route path="/notifications" element={<Notification />} />
          <Route path="/booking-history" element={<BookingHistory />} />
          <Route path="/payment-history" element={<PaymentHistory />} />
          <Route path="/user-setting" element={<UserSettings />} />
        </Route>

        {/* 👤 Student Routes */}
        <Route element={<ProtectedRoutes allowedRoles={["student","admin"]} />}>
          <Route path="/user-dashboard/*" element={<UserDashboard />} />
        </Route>

        {/* 🏠 PG Owner Routes */}
        <Route element={<ProtectedRoutes allowedRoles={["owner","admin"]} />}>
          <Route path="/pg-owner-dashboard" element={<OwnerDashboard />} />
          <Route path="/addnewpg" element={<AddNewPg />} />
          <Route path="/pgEdit/update/:id" element={<AddNewPg isEdit={true} />} />
          <Route path="/pg-owner-profile" element={<PGOwnerProfile />} />
        </Route>

        {/* 👑 Admin Routes */}
        <Route element={<ProtectedRoutes allowedRoles={["admin"]} />}>
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/all-pg-listed" element={<PGListings />} />
          <Route path="/users-list" element={<UserListings />} />
          <Route path="/owners-list" element={<OwnerListings />} />
          <Route path="/track-payments" element={<DetailsOfPayment />} />
          <Route path="/track-bookings" element={<DetailsOfBooking />} />
          <Route path="/add-faq" element={<AddFAQ />} />
          <Route path="/complaints" element={<AdminComplaints/>} />
          <Route path="/queries" element={<AdminQueries/>} />
          <Route path="/pg-request" element={<PGRequest/>} />
          <Route path="/add-colleges" element={<CollegeForm/>} />
        </Route>

        {/* Catch-all 404 */}
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
