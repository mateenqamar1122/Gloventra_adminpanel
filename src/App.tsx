import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "@/context/CartContext";
import { B2BProvider } from "@/context/B2BContext";
import { SuperAdminProvider } from "@/context/SuperAdminContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdminLayout from "@/components/admin/AdminLayout";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import AdminOverview from "./pages/admin/AdminOverview";
import AdminProducts from "./pages/admin/AdminProducts_new.tsx";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminNotifications from "./pages/admin/AdminNotifications";
import NotFound from "./pages/NotFound";
import ContactUs from "./pages/ContactUs";
import FAQ from "./pages/FAQ";
import ShippingInfo from "./pages/ShippingInfo";
import About from "./pages/About";
import EditProfile from "./pages/EditProfile";
import Electronics from "./pages/Electronics";
import Fashion from "./pages/Fashion";
import Marketplace from "./pages/Marketplace";
import B2BRegistration from "./pages/B2BRegistration";
import BulkOrder from "./pages/BulkOrder";
import { Courses, CourseDetails, LecturePlayerPage, PDFLecturePage, QuizPage, AssignmentPage, CoursesDashboard } from "./course";
import InstructorCourses from "./course/pages/InstructorCourses";
import CourseEditor from "./course/pages/CourseEditor";
import { ProfilePublic, ProfileEdit } from "./phase4/profiles";
import { JobBoard, JobDetails, ApplicantDashboard } from "./phase4/jobs";
import { MentorList, MentorProfile } from "./phase4/mentorship";
import { CommunityFeed } from "./phase4/community";
import { MessagesPage } from "./phase4/messages";
import { PointsDashboard } from "./phase4/gamification";
import { AnalyticsDashboard } from "./phase4/analytics";
import { CompanyDashboard } from "./phase4/company";
import { ShippingPage } from "./features/shipping";
import { InvoicePage } from "./features/invoice";
import { FinanceAnalyticsDashboard } from "./features/analytics";
import { GlobalSettingsPage } from "./features/settings";
import SuperAdminDashboard from "./pages/admin/SuperAdminDashboard";
import SuperAdminUsers from "./pages/admin/SuperAdminUsers";
import SuperAdminSellers from "./pages/admin/SuperAdminSellers";
import SuperAdminCourses from "./pages/admin/SuperAdminCourses";
import SuperAdminSettings from "./pages/admin/SuperAdminSettings";
import SuperAdminAnalytics from "./pages/admin/SuperAdminAnalytics";
import SuperAdminMarketplace from "./pages/admin/SuperAdminMarketplace";
import SuperAdminLogin from "./pages/SuperAdminLogin";
import ProtectedSuperAdminRoute from "./components/ProtectedSuperAdminRoute";

const queryClient = new QueryClient();

import { UserProvider } from "@/context/UserContext";

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <B2BProvider>
        <CartProvider>
          <UserProvider>
            <SuperAdminProvider>
              <Toaster />
              <Sonner />
              <BrowserRouter>
                <Routes>
                  {/* Super Admin Login Route */}
                  <Route path="/super-admin-login" element={<SuperAdminLogin />} />

                  {/* Super Admin Routes - Protected with Login */}
                  <Route path="/super-admin" element={<ProtectedSuperAdminRoute><SuperAdminDashboard /></ProtectedSuperAdminRoute>} />
                  <Route path="/super-admin/users" element={<ProtectedSuperAdminRoute><SuperAdminUsers /></ProtectedSuperAdminRoute>} />
                  <Route path="/super-admin/sellers" element={<ProtectedSuperAdminRoute><SuperAdminSellers /></ProtectedSuperAdminRoute>} />
                  <Route path="/super-admin/courses" element={<ProtectedSuperAdminRoute><SuperAdminCourses /></ProtectedSuperAdminRoute>} />
                  <Route path="/super-admin/settings" element={<ProtectedSuperAdminRoute><SuperAdminSettings /></ProtectedSuperAdminRoute>} />
                  <Route path="/super-admin/analytics" element={<ProtectedSuperAdminRoute><SuperAdminAnalytics /></ProtectedSuperAdminRoute>} />
                  <Route path="/super-admin/marketplace" element={<ProtectedSuperAdminRoute><SuperAdminMarketplace /></ProtectedSuperAdminRoute>} />

                  {/* Admin Routes - No Navbar/Footer */}
                  <Route path="/admin" element={<AdminLayout><AdminOverview /></AdminLayout>} />
                  <Route path="/admin/products" element={<AdminLayout><AdminProducts /></AdminLayout>} />
                  <Route path="/admin/orders" element={<AdminLayout><AdminOrders /></AdminLayout>} />
                  <Route path="/admin/notifications" element={<AdminLayout><AdminNotifications /></AdminLayout>} />
                  <Route path="/admin/users" element={<AdminLayout><AdminUsers /></AdminLayout>} />

                  {/* Public Routes - With Navbar/Footer */}
                  <Route path="/*" element={
                    <div className="flex flex-col min-h-screen">
                      <Navbar />
                      <main className="flex-1">
                        <Routes>
                          <Route path="/" element={<Home />} />
                          <Route path="/products" element={<Products />} />
                          <Route path="/products/:id" element={<ProductDetail />} />
                          <Route path="/cart" element={<Cart />} />
                          <Route path="/checkout" element={<Checkout />} />
                          <Route path="/login" element={<Login />} />
                          <Route path="/signup" element={<Signup />} />
                          <Route path="/b2b-register" element={<B2BRegistration />} />
                          <Route path="/bulk-order" element={<BulkOrder />} />
                          <Route path="/dashboard" element={<Dashboard />} />
                          <Route path="/orders" element={<Orders />} />
                          <Route path="/contact-us" element={<ContactUs />} />
                          <Route path="/faq" element={<FAQ />} />
                          <Route path="/shipping-info" element={<ShippingInfo />} />
                          <Route path="/about" element={<About />} />
                          <Route path="/edit-profile" element={<EditProfile />} />
                          <Route path="/dashboard/edit-profile" element={<EditProfile />} />
                          <Route path="/electronics" element={<Electronics />} />
                          <Route path="/fashion" element={<Fashion />} />
                          <Route path="/marketplace" element={<Marketplace />} />
                          <Route path="/courses" element={<Courses />} />
                          <Route path="/courses/:id" element={<CourseDetails />} />
                          <Route path="/course/:id" element={<CourseDetails />} />
                          <Route path="/course/:id/lecture/:lectureId" element={<LecturePlayerPage />} />
                          <Route path="/course/:id/lecture/:pdfId" element={<PDFLecturePage />} />
                          <Route path="/course/:id/quiz/:quizId" element={<QuizPage />} />
                          <Route path="/course/:id/assignment/:assignmentId" element={<AssignmentPage />} />
                          <Route path="/courses_dashboard" element={<CoursesDashboard />} />
                          <Route path="/instructor/courses" element={<InstructorCourses />} />
                          <Route path="/instructor/courses/create" element={<CourseEditor />} />
                          <Route path="/instructor/courses/:id/edit" element={<CourseEditor />} />
                          <Route path="/profile/edit" element={<ProfileEdit />} />
                          <Route path="/profile/:userId" element={<ProfilePublic />} />
                          <Route path="/jobs" element={<JobBoard />} />
                          <Route path="/jobs/:id" element={<JobDetails />} />
                          <Route path="/applications" element={<ApplicantDashboard />} />
                          <Route path="/mentors" element={<MentorList />} />
                          <Route path="/mentors/:id" element={<MentorProfile />} />
                          <Route path="/community" element={<CommunityFeed />} />
                          <Route path="/messages" element={<MessagesPage />} />
                          <Route path="/gamification" element={<PointsDashboard />} />
                          <Route path="/analytics" element={<AnalyticsDashboard />} />
                          <Route path="/company" element={<CompanyDashboard />} />
                          <Route path="/shipping" element={<ShippingPage />} />
                          <Route path="/invoices" element={<InvoicePage />} />
                          <Route path="/finance-analytics" element={<FinanceAnalyticsDashboard />} />
                          <Route path="/settings" element={<GlobalSettingsPage />} />
                          <Route path="*" element={<NotFound />} />
                        </Routes>
                      </main>
                      <Footer />
                    </div>
                  } />
                </Routes>
              </BrowserRouter>
            </SuperAdminProvider>
          </UserProvider>
        </CartProvider>
      </B2BProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
