import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { jwtDecode } from "jwt-decode";
import {
  IconActivity,
  IconStethoscope,
  IconUsers,
  IconCalendarEvent,
  IconBuildingHospital,
  IconArrowRight,
  IconShieldCheck,
  IconMedicineSyrup,
  IconCloudUpload,
  IconChevronRight,
  IconHeart,
} from "@tabler/icons-react";

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const token = useSelector((state: any) => state.jwt);

  // Auto-redirect if user is already logged in
  useEffect(() => {
    if (token) {
      try {
        const user: any = jwtDecode(token);
        const role = user?.role?.toLowerCase();
        if (role) {
          navigate(`/${role}/dashboard`);
        }
      } catch (err) {
        console.error("Failed to decode token", err);
      }
    }
  }, [token, navigate]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col selection:bg-teal-500 selection:text-white">
      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <div className="w-11 h-11 rounded-xl bg-teal-500 flex items-center justify-center text-white shadow-lg shadow-teal-500/20 relative overflow-hidden group">
              <span className="absolute inset-0 w-full h-full bg-gradient-to-tr from-teal-600 to-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              <IconActivity className="w-6 h-6 relative z-10 animate-pulse" />
            </div>
            <span className="font-bold text-xl sm:text-2xl tracking-tight text-slate-900 font-heading">
              HMS<span className="text-teal-500">Care</span>
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 font-medium text-slate-600">
            <button onClick={() => scrollToSection("features")} className="hover:text-teal-500 transition-colors duration-200 cursor-pointer">
              Features
            </button>
            <button onClick={() => scrollToSection("departments")} className="hover:text-teal-500 transition-colors duration-200 cursor-pointer">
              Departments
            </button>
            <button onClick={() => scrollToSection("about")} className="hover:text-teal-500 transition-colors duration-200 cursor-pointer">
              About
            </button>
            <button onClick={() => scrollToSection("statistics")} className="hover:text-teal-500 transition-colors duration-200 cursor-pointer">
              Analytics
            </button>
          </nav>

          {/* Auth Action Buttons */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/login")}
              className="px-5 py-2.5 rounded-xl font-semibold text-slate-700 hover:text-teal-500 hover:bg-slate-50 transition-all duration-200 cursor-pointer"
            >
              Sign In
            </button>
            <button
              onClick={() => navigate("/register")}
              className="px-5 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-600 text-white font-semibold shadow-md shadow-teal-500/10 hover:shadow-lg hover:shadow-teal-500/20 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-24 md:py-32 bg-gradient-to-b from-teal-50/50 via-white to-slate-50">
        <div className="absolute inset-0 pointer-events-none opacity-40">
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-teal-200 blur-3xl"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-emerald-100 blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="md:col-span-7 text-left space-y-8 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 text-teal-700 border border-teal-100 text-sm font-semibold">
                <IconShieldCheck className="w-4 h-4 text-teal-600" />
                <span>Next-Gen Healthcare Management System</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight font-heading">
                Compassionate Care, <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-teal-500 to-emerald-500 bg-clip-text text-transparent">
                  Intelligent Tech.
                </span>
              </h1>

              <p className="text-lg text-slate-600 leading-relaxed">
                Empower your clinical workflow, simplify appointment scheduling, secure digital prescriptions, and streamline pharmacy management with our integrated hospital ecosystem.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  onClick={() => navigate("/register")}
                  className="px-8 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold shadow-lg hover:shadow-xl active:scale-98 transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer"
                >
                  Create an Account
                  <IconArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
                <button
                  onClick={() => scrollToSection("features")}
                  className="px-8 py-4 rounded-xl border-2 border-slate-200 hover:border-teal-500 text-slate-700 hover:text-teal-600 font-semibold bg-white hover:bg-teal-50/10 transition-all duration-200 flex items-center justify-center cursor-pointer"
                >
                  Explore Features
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-100">
                <div>
                  <div className="text-3xl font-extrabold text-slate-900 font-heading">15k+</div>
                  <div className="text-sm text-slate-500 mt-1">Patients Served</div>
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-slate-900 font-heading">120+</div>
                  <div className="text-sm text-slate-500 mt-1">Specialist Doctors</div>
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-slate-900 font-heading">99.8%</div>
                  <div className="text-sm text-slate-500 mt-1">Accuracy Rate</div>
                </div>
              </div>
            </div>

            {/* Right Visual Content (Premium Dashboard Mock / Illustrative Cards) */}
            <div className="md:col-span-5 relative hidden md:block">
              <div className="relative mx-auto w-full max-w-[420px] aspect-[4/5] bg-gradient-to-tr from-teal-500 to-emerald-400 rounded-3xl p-1 shadow-2xl shadow-teal-500/20">
                <div className="w-full h-full bg-slate-900 rounded-[22px] overflow-hidden p-6 relative flex flex-col justify-between">
                  <div className="space-y-4">
                    {/* Fake App Header */}
                    <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                      <span className="text-xs text-slate-500">hms-dashboard.io</span>
                    </div>

                    {/* Stats Widget */}
                    <div className="bg-slate-800/80 backdrop-blur border border-slate-700/50 rounded-2xl p-4 space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-400 font-medium">Daily Appointments</span>
                        <span className="text-xs text-teal-400 font-semibold bg-teal-950 px-2 py-0.5 rounded-full">+12%</span>
                      </div>
                      <div className="text-2xl font-bold text-white">48 Patients</div>
                      <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-teal-400 h-full rounded-full" style={{ width: "75%" }}></div>
                      </div>
                    </div>

                    {/* Doctor Card */}
                    <div className="bg-slate-800/80 backdrop-blur border border-slate-700/50 rounded-2xl p-4 flex gap-4 items-center">
                      <div className="w-12 h-12 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-400">
                        <IconStethoscope className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white">Dr. Sarah Jenkins</div>
                        <div className="text-xs text-slate-400">Cardiology Specialist</div>
                      </div>
                      <div className="ml-auto w-2 h-2 rounded-full bg-emerald-500 animate-ping"></div>
                    </div>

                    {/* Prescription Widget */}
                    <div className="bg-slate-800/80 backdrop-blur border border-slate-700/50 rounded-2xl p-4 space-y-2">
                      <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Digital Pharmacy</div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-300">Amoxicillin 500mg</span>
                        <span className="text-teal-400 font-semibold">In Stock</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-300">Metformin 1000mg</span>
                        <span className="text-teal-400 font-semibold">In Stock</span>
                      </div>
                    </div>
                  </div>

                  {/* Quick actions mockup */}
                  <div className="border-t border-slate-800 pt-4 mt-6">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-400">Role-Based Gateways Enabled</span>
                      <div className="flex gap-1.5">
                        <span className="text-[10px] bg-slate-800 border border-slate-700 px-2 py-0.5 rounded text-teal-400 font-semibold">Doctor</span>
                        <span className="text-[10px] bg-slate-800 border border-slate-700 px-2 py-0.5 rounded text-emerald-400 font-semibold">Patient</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white relative scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
            <h2 className="text-base text-teal-600 uppercase tracking-widest font-bold">Comprehensive Capabilities</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
              Everything You Need to Manage Health Services
            </p>
            <p className="text-lg text-slate-500">
              Our decentralized microservices platform is designed to provide high speed, extreme reliability, and a clean user experience.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-8 rounded-2xl bg-slate-50 hover:bg-white border border-transparent hover:border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-6 group-hover:bg-teal-500 group-hover:text-white transition-all duration-300">
                <IconUsers className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Multi-Role Gateways</h3>
              <p className="text-slate-600 leading-relaxed">
                Dedicated interfaces for Admins, Doctors, and Patients. Tailored functionalities to cater specifically to every user's daily goals.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 rounded-2xl bg-slate-50 hover:bg-white border border-transparent hover:border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-6 group-hover:bg-teal-500 group-hover:text-white transition-all duration-300">
                <IconCalendarEvent className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Appointment Booking</h3>
              <p className="text-slate-600 leading-relaxed">
                Patients can effortlessly select doctors, schedule appointments, and follow real-time schedules. Doctors can view lists and edit statuses.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 rounded-2xl bg-slate-50 hover:bg-white border border-transparent hover:border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-6 group-hover:bg-teal-500 group-hover:text-white transition-all duration-300">
                <IconStethoscope className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Clinical Records</h3>
              <p className="text-slate-600 leading-relaxed">
                Complete digitizing of medical logs, patient histories, and active prescriptions. Secure, reliable, and accessible instantly on demand.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-8 rounded-2xl bg-slate-50 hover:bg-white border border-transparent hover:border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-6 group-hover:bg-teal-500 group-hover:text-white transition-all duration-300">
                <IconMedicineSyrup className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Pharmacy Inventory</h3>
              <p className="text-slate-600 leading-relaxed">
                Real-time tracking of medicine catalog, warehouse stocks, sales operations, and alert lists for low inventory levels.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-8 rounded-2xl bg-slate-50 hover:bg-white border border-transparent hover:border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-6 group-hover:bg-teal-500 group-hover:text-white transition-all duration-300">
                <IconCloudUpload className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Media Cloud Upload</h3>
              <p className="text-slate-600 leading-relaxed">
                Secure cloud upload options for patient reports, digital copies of scan diagnostics, and doc records in isolated buckets.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-8 rounded-2xl bg-slate-50 hover:bg-white border border-transparent hover:border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-6 group-hover:bg-teal-500 group-hover:text-white transition-all duration-300">
                <IconShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">JWT Stateless Security</h3>
              <p className="text-slate-600 leading-relaxed">
                Centralized gateway filter validation and role decoding protects all APIs from unauthorized client requests.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section id="departments" className="py-24 bg-slate-50 border-y border-slate-100 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
            <h2 className="text-base text-teal-600 uppercase tracking-widest font-bold font-sans">Our Specialties</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
              Dedicated Medical Departments
            </p>
            <p className="text-lg text-slate-500">
              Access the clinical dashboards of specialized internal hospital domains.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Dept 1 */}
            <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200 border border-slate-100 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-red-50 text-red-500 flex items-center justify-center font-bold mb-4">
                  <IconHeart className="w-5.5 h-5.5" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-2">Cardiology</h4>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Electrocardiograms, heart health schedules, diagnostic scanning, and treatment.
                </p>
              </div>
              <div className="flex items-center text-teal-600 font-semibold text-sm mt-6 hover:gap-1.5 transition-all gap-1 cursor-pointer" onClick={() => navigate("/login")}>
                Consult Doctor <IconChevronRight className="w-4 h-4" />
              </div>
            </div>

            {/* Dept 2 */}
            <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200 border border-slate-100 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-500 flex items-center justify-center font-bold mb-4">
                  <IconStethoscope className="w-5.5 h-5.5" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-2">General Medicine</h4>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Regular health checkups, primary illness consults, and comprehensive health monitoring.
                </p>
              </div>
              <div className="flex items-center text-teal-600 font-semibold text-sm mt-6 hover:gap-1.5 transition-all gap-1 cursor-pointer" onClick={() => navigate("/login")}>
                Consult Doctor <IconChevronRight className="w-4 h-4" />
              </div>
            </div>

            {/* Dept 3 */}
            <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200 border border-slate-100 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-500 flex items-center justify-center font-bold mb-4">
                  <IconActivity className="w-5.5 h-5.5" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-2">Neurology</h4>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Treatment of spinal cord and nervous system diseases with digital records.
                </p>
              </div>
              <div className="flex items-center text-teal-600 font-semibold text-sm mt-6 hover:gap-1.5 transition-all gap-1 cursor-pointer" onClick={() => navigate("/login")}>
                Consult Doctor <IconChevronRight className="w-4 h-4" />
              </div>
            </div>

            {/* Dept 4 */}
            <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200 border border-slate-100 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center font-bold mb-4">
                  <IconMedicineSyrup className="w-5.5 h-5.5" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-2">Internal Pharmacy</h4>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Instant access to custom medications, verified drug stocks, and item sales logging.
                </p>
              </div>
              <div className="flex items-center text-teal-600 font-semibold text-sm mt-6 hover:gap-1.5 transition-all gap-1 cursor-pointer" onClick={() => navigate("/login")}>
                Go to Pharmacy <IconChevronRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column - Image Mock */}
            <div className="relative rounded-3xl overflow-hidden bg-slate-100 aspect-video md:aspect-square flex items-center justify-center shadow-lg border border-slate-200/50">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 to-indigo-500/5 z-10"></div>
              <IconBuildingHospital className="w-32 h-32 text-teal-500 relative z-20 animate-bounce" />
            </div>

            {/* Right Column - Text Info */}
            <div className="text-left space-y-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold uppercase tracking-wider">
                Who We Are
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-heading">
                A Unified Digital Hub For Hospital Management
              </h2>
              <p className="text-slate-600 leading-relaxed text-lg">
                HMSCare is built to address operational challenges faced in modern clinical systems. By implementing a decentralized architecture, we provide independent databases for patient profiles, appointment records, users, and pharmaceutical goods.
              </p>
              <div className="space-y-4 font-medium text-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-teal-500/10 text-teal-600 flex items-center justify-center">
                    ✓
                  </div>
                  <span>High Availability with Spring Cloud Eureka Registry</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-teal-500/10 text-teal-600 flex items-center justify-center">
                    ✓
                  </div>
                  <span>Secured with JSON Web Token Filters</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-teal-500/10 text-teal-600 flex items-center justify-center">
                    ✓
                  </div>
                  <span>Multi-Tenant Capabilities for Clinics and Pharmacy Vendors</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics / Interactive Dashboard Showcase */}
      <section id="statistics" className="py-20 bg-slate-900 text-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl sm:text-5xl font-extrabold text-teal-400 font-heading">99.9%</div>
              <div className="text-xs sm:text-sm uppercase tracking-wider text-slate-400">Server Uptime</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl sm:text-5xl font-extrabold text-teal-400 font-heading">150k+</div>
              <div className="text-xs sm:text-sm uppercase tracking-wider text-slate-400">Records Saved</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl sm:text-5xl font-extrabold text-teal-400 font-heading">&lt; 2.5s</div>
              <div className="text-xs sm:text-sm uppercase tracking-wider text-slate-400">Average Load Time</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl sm:text-5xl font-extrabold text-teal-400 font-heading">24 / 7</div>
              <div className="text-xs sm:text-sm uppercase tracking-wider text-slate-400">Doctor Access</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-teal-600 to-emerald-600 text-white relative">
        <div className="absolute inset-0 bg-slate-900/10 pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 text-center space-y-8 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading">
            Ready to Streamline Your Clinical Operations?
          </h2>
          <p className="text-lg text-teal-50/90 max-w-2xl mx-auto leading-relaxed">
            Join the medical personnel and patients who have already optimized their scheduling and prescription record storage.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => navigate("/register")}
              className="px-8 py-4 rounded-xl bg-white hover:bg-slate-50 text-teal-700 font-bold shadow-lg active:scale-95 transition-all duration-200 cursor-pointer"
            >
              Sign Up For Free
            </button>
            <button
              onClick={() => navigate("/login")}
              className="px-8 py-4 rounded-xl bg-teal-700/40 hover:bg-teal-700/60 border border-teal-400/50 font-bold active:scale-95 transition-all duration-200 cursor-pointer"
            >
              Access Member Login
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-teal-500 flex items-center justify-center text-white">
              <IconActivity className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg text-white font-heading">
              HMS<span className="text-teal-500">Care</span>
            </span>
          </div>
          <p className="text-sm text-slate-500 text-center md:text-right">
            © {new Date().getFullYear()} HMSCare. All rights reserved. Designed for excellence.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
