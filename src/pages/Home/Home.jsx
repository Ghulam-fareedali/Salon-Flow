import Navbar from "../../components/layout/Navbar";
import Dashboard from "../../assets/images/Dashboard.png";
import HeroBg from "../../assets/images/hero.png";
const Home = () => {
  return (
    <div className="min-h-screen pt-16 bg-black text-white relative overflow-hidden">
       {/* Background Image */}
   <img
  src={HeroBg}
  alt="Salon Background"
  className="absolute inset-0 w-full h-full object-cover opacity-45 z-0"
/>
{/* Dark Overlay */}
<div className="absolute inset-0 bg-black/30 -z-20"></div>
      {/* Purple Glow */}
   <div className="absolute top-10 -right-52 w-[800px] h-[800px] rounded-full bg-purple-600/25 blur-[280px]"></div>

<div className="absolute bottom-0 right-32 w-[400px] h-[400px] rounded-full bg-fuchsia-500/20 blur-[180px]"></div>
      <Navbar />

     <main className="pt-32">
  <section className="relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-5">

<div className="grid grid-cols-1 lg:grid-cols-2 items-center min-h-[90vh] gap-12">
        {/* Left Side */}
        <div>
         <div className="inline-block px-6 py-3 rounded-full bg-purple-900/40 border border-purple-700 text-sm text-gray-200">
  #1 Salon Management System
</div>
<h1 className="max-w-xl mt-6 text-5xl lg:text-7xl font-bold leading-[1.05]">
  Manage Your Salon
  <br />
  <span className="text-purple-500">
    Smartly & Effortlessly
  </span>
</h1>
<p className="mt-8 text-gray-400 text-lg leading-8 max-w-xl">
  Salon Flow is the all-in-one solution for salons, spas, and beauty
  businesses to manage appointments, customers, staff, and more.
</p>
<div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
  <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-violet-500 hover:scale-105 transition-all duration-300 font-semibold shadow-lg shadow-purple-600/20">
  Get Started Free →
</button>
 <button className="flex items-center gap-3 px-8 py-4 border border-gray-700 rounded-xl hover:border-purple-500 transition-all duration-300">

    <span className="w-9 h-9 rounded-full bg-white flex items-center justify-center">
        ▶
    </span>

    <span>Watch Demo</span>

</button>
</div>

<div className="mt-8 flex items-center gap-3 text-gray-400">
  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-purple-600 text-white text-sm">
    ✓
  </span>

  <span>No credit card required</span>
</div>

        </div>

        {/* Right Side */}
        <div>
       <div className="relative flex justify-center lg:justify-end">
 <img
  src={Dashboard}
  alt="Dashboard"
  className="w-full max-w-3xl object-contain lg:translate-y-6 shadow-[0_0_80px_rgba(168,85,247,0.25)] relative z-10 lg:pt-12"
/>
</div>
        </div>

      </div>

    </div>
  </section>
  {/* Trusted Salons */}
<section className="bg-white text-gray-900 py-10 relative z-10">
  <div className="max-w-7xl mx-auto px-5 text-center">

    <h2 className="text-xl md:text-2xl font-bold mb-8">
      Trusted by 500+ Salons Worldwide
    </h2>

    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center">

      <div className="font-semibold text-gray-500">
        LUXE SALON
      </div>

      <div className="font-semibold text-gray-500">
        GLOW & GO
      </div>

      <div className="font-semibold text-gray-500">
        BEAUTY HUB
      </div>

      <div className="font-semibold text-gray-500">
        ELEGANT TOUCH
      </div>

      <div className="font-semibold text-gray-500">
        URBAN LOOKS
      </div>

      <div className="font-semibold text-gray-500">
        PINK SALON
      </div>

    </div>
  </div>
</section>
{/* Features Section */}
<section className="relative z-10 bg-white text-gray-900 py-20">
  <div className="max-w-7xl mx-auto px-5">

    {/* Section Header */}
    <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">

      {/* Left Side */}
      <div>
        <h2 className="text-3xl md:text-4xl font-bold leading-tight">
          Everything You Need to
          <br />
          Run Your Salon{" "}
          <span className="text-purple-600">Smoothly</span>
        </h2>

        <p className="text-gray-500 mt-4 max-w-xl">
          From appointment booking to staff management, Salon Flow
          helps you focus on what matters most — your clients.
        </p>
      </div>

      {/* Right Side */}
      <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition">
        Explore Features →
      </button>

    </div>
      {/* Features Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* Card 1 */}
<div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition">

  {/* Icon */}
  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-purple-100 text-purple-600 mb-5">
    📅
  </div>

  {/* Title */}
  <h3 className="text-lg font-semibold text-gray-900 mb-2">
    Appointment Management
  </h3>

  {/* Description */}
  <p className="text-sm text-gray-500 leading-relaxed">
    Easily manage appointments, schedules and reminders.
  </p>

</div>
{/* Card 2 */}
<div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition">

  {/* Icon */}
  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-purple-100 text-purple-600 mb-5">
    👥
  </div>

  {/* Title */}
  <h3 className="text-lg font-semibold text-gray-900 mb-2">
    Customer Management
  </h3>

  {/* Description */}
  <p className="text-sm text-gray-500 leading-relaxed">
    Keep all your customer information organized.
  </p>

</div>
{/* Card 3 */}
<div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition">

  {/* Icon */}
  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-purple-100 text-purple-600 mb-5">
    👤
  </div>

  {/* Title */}
  <h3 className="text-lg font-semibold text-gray-900 mb-2">
    Staff Management
  </h3>

  {/* Description */}
  <p className="text-sm text-gray-500 leading-relaxed">
    Manage your staff, roles, and performance.
  </p>

</div>

{/* Card 4 */}
<div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition">

  {/* Icon */}
  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-purple-100 text-purple-600 mb-5">
    ✂️
  </div>

  {/* Title */}
  <h3 className="text-lg font-semibold text-gray-900 mb-2">
    Services & Pricing
  </h3>

  {/* Description */}
  <p className="text-sm text-gray-500 leading-relaxed">
    Manage services, durations, and pricing effortlessly.
  </p>

</div>
{/* Card 5 */}
<div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition">

  {/* Icon */}
  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-purple-100 text-purple-600 mb-5">
    💰
  </div>

  {/* Title */}
  <h3 className="text-lg font-semibold text-gray-900 mb-2">
    Sales & Revenue
  </h3>

  {/* Description */}
  <p className="text-sm text-gray-500 leading-relaxed">
    Track your sales and monitor your salon revenue with ease.
  </p>

</div>
{/* Card 6 */}
<div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition">

  {/* Icon */}
  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-purple-100 text-purple-600 mb-5">
    📊
  </div>

  {/* Title */}
  <h3 className="text-lg font-semibold text-gray-900 mb-2">
    Reports & Analytics
  </h3>

  {/* Description */}
  <p className="text-sm text-gray-500 leading-relaxed">
    Get clear insights into your salon's performance and growth.
  </p>

</div>
    </div>
  </div>
</section>
{/* Statistics Section */}
<section className="bg-[#12082b] text-white py-10">
  <div className="max-w-7xl mx-auto px-5">

    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

      {/* Stat 1 */}
      <div>
        <h3 className="text-3xl md:text-4xl font-bold text-purple-400">
          500+
        </h3>
        <p className="text-gray-300 mt-2">
          Salons Trust Us
        </p>
      </div>

      {/* Stat 2 */}
      <div>
        <h3 className="text-3xl md:text-4xl font-bold text-purple-400">
          10K+
        </h3>
        <p className="text-gray-300 mt-2">
          Happy Customers
        </p>
      </div>

      {/* Stat 3 */}
      <div>
        <h3 className="text-3xl md:text-4xl font-bold text-purple-400">
          50K+
        </h3>
        <p className="text-gray-300 mt-2">
          Appointments Managed
        </p>
      </div>

      {/* Stat 4 */}
      <div>
        <h3 className="text-3xl md:text-4xl font-bold text-purple-400">
          99.9%
        </h3>
        <p className="text-gray-300 mt-2">
          Uptime & Reliability
        </p>
      </div>

    </div>

  </div>
</section>
{/* Why Choose Us Section */}
<section className="relative z-20 bg-white text-gray-900 py-20 isolate">
  <div className="max-w-7xl mx-auto px-5">

    {/* Section Header */}
    <div className="text-center mb-12">

      <h2 className="text-3xl md:text-4xl font-bold">
        Why Choose
        <span className="text-purple-600"> Salon Flow?</span>
      </h2>

      <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
        We provide the best tools to help your salon business
        grow and succeed.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">

  <div className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm">
    <div className="w-12 h-12 mx-auto mb-5 rounded-full bg-purple-100 flex items-center justify-center">
  <span className="text-purple-600 text-xl">✦</span>
</div>
    <h3 className="text-xl font-semibold mb-3">
      Easy to Use
    </h3>
    <p className="text-gray-500">
      Simple and clean interface that anyone can use.
    </p>
  </div>

  <div className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm">
    <div className="w-12 h-12 mx-auto mb-5 rounded-full bg-purple-100 flex items-center justify-center">
  <span className="text-purple-600 text-xl">⏱</span>
</div>
    <h3 className="text-xl font-semibold mb-3">
      Save Time
    </h3>
    <p className="text-gray-500">
      Automate tasks and save valuable time.
    </p>
  </div>

  <div className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm">
    <div className="w-12 h-12 mx-auto mb-5 rounded-full bg-purple-100 flex items-center justify-center">
  <span className="text-purple-600 text-xl">♨</span>
</div>
    <h3 className="text-xl font-semibold mb-3">
      Increase Revenue
    </h3>
    <p className="text-gray-500">
      Better management helps you earn more.
    </p>
  </div>

  <div className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm">
    <div className="w-12 h-12 mx-auto mb-5 rounded-full bg-purple-100 flex items-center justify-center">
  <span className="text-purple-600 text-xl">♢</span>
</div>
    <h3 className="text-xl font-semibold mb-3">
      Secure & Reliable
    </h3>
    <p className="text-gray-500">
      Your data is safe with enterprise-grade security.
    </p>
  </div>

  <div className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm">
    <div className="w-12 h-12 mx-auto mb-5 rounded-full bg-purple-100 flex items-center justify-center">
  <span className="text-purple-600 text-xl">▣</span>
</div>
    <h3 className="text-xl font-semibold mb-3">
      Access Anywhere
    </h3>
    <p className="text-gray-500">
      Access your business from any device, anytime.
    </p>
  </div>

  <div className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm">
    <div className="w-12 h-12 mx-auto mb-5 rounded-full bg-purple-100 flex items-center justify-center">
  <span className="text-purple-600 text-xl">◯</span>
</div>
    <h3 className="text-xl font-semibold mb-3">
      24/7 Support
    </h3>
    <p className="text-gray-500">
      Our support team is always here to help you.
    </p>
  </div>

</div>

    </div>

    {/* Benefits Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

    </div>

  </div>
</section>
<section className="relative z-20 isolate bg-white text-gray-900 py-20">

  <div className="max-w-6xl mx-auto px-6 text-center">

    <h2 className="text-3xl md:text-4xl font-bold leading-tight">
      Simple & Transparent
      <br />
      <span className="text-purple-600">Pricing</span>
    </h2>

    <p className="text-gray-500 mt-4">
      Choose the perfect plan for your salon.
    </p>

    <div className="flex justify-center items-center gap-2 mt-8">

      <button className="bg-purple-600 text-white px-6 py-2 rounded-full font-medium">
        Monthly
      </button>

      <button className="bg-gray-100 text-gray-700 px-6 py-2 rounded-full font-medium">
        Yearly (Save 20%)
      </button>

    </div>

  </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">

  {/* Basic Plan */}
  <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
    <h3 className="text-xl font-bold">Basic</h3>

    <p className="text-gray-500 mt-2">
      Perfect for small salons
    </p>

    <div className="mt-6">
      <span className="text-4xl font-bold">$19</span>
      <span className="text-gray-500"> /month</span>
    </div>

    <div className="mt-6 space-y-3 text-gray-600">
      <p>✓ Up to 5 Staff</p>
      <p>✓ Appointment Management</p>
      <p>✓ Customer Management</p>
      <p>✓ Basic Reports</p>
    </div>

    <button className="w-full mt-8 border border-purple-600 text-purple-600 py-3 rounded-lg font-semibold hover:bg-purple-600 hover:text-white transition">
      Get Started
    </button>
  </div>


  {/* Pro Plan */}
  <div className="relative bg-white border-2 border-purple-500 rounded-2xl p-8 shadow-md">

    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-purple-600 text-white px-5 py-1 rounded-full text-sm font-semibold">
      Popular
    </div>

    <h3 className="text-xl font-bold">Pro</h3>

    <p className="text-gray-500 mt-2">
      Best for growing salons
    </p>

    <div className="mt-6">
      <span className="text-4xl font-bold">$39</span>
      <span className="text-gray-500"> /month</span>
    </div>

    <div className="mt-6 space-y-3 text-gray-600">
      <p>✓ Up to 15 Staff</p>
      <p>✓ All Basic Features</p>
      <p>✓ Staff Management</p>
      <p>✓ Sales & Reports</p>
      <p>✓ Email & SMS Reminders</p>
    </div>

    <button className="w-full mt-8 bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition">
      Get Started
    </button>
  </div>


  {/* Premium Plan */}
  <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
    <h3 className="text-xl font-bold">Premium</h3>

    <p className="text-gray-500 mt-2">
      For large salon businesses
    </p>

    <div className="mt-6">
      <span className="text-4xl font-bold">$69</span>
      <span className="text-gray-500"> /month</span>
    </div>

    <div className="mt-6 space-y-3 text-gray-600">
      <p>✓ Unlimited Staff</p>
      <p>✓ All Pro Features</p>
      <p>✓ Advanced Analytics</p>
      <p>✓ Priority Support</p>
      <p>✓ Custom Integrations</p>
    </div>

    <button className="w-full mt-8 border border-purple-600 text-purple-600 py-3 rounded-lg font-semibold hover:bg-purple-600 hover:text-white transition">
      Get Started
    </button>
  </div>

</div>
</section>
  
{/* Testimonials Section */}
<section className="bg-white text-gray-900 py-20 px-6 relative z-10">

  <div className="max-w-6xl mx-auto text-center">

    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
      What Our Clients Say
    </h2>

    <p className="text-gray-500 mt-3">
      Real stories from real salon owners.
    </p>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">

      {/* Testimonial 1 */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm text-left">

        <div className="text-purple-600 text-3xl mb-4">
          “
        </div>

        <p className="text-gray-600 leading-relaxed">
          Salon Flow has completely changed how we manage our salon.
          It's easy to use and saves us so much time!
        </p>

        <div className="mt-6">
          <h3 className="font-semibold text-gray-900">
            Ayesha Malik
          </h3>

          <p className="text-sm text-gray-500">
            Luxe Salon
          </p>
        </div>

      </div>


      {/* Testimonial 2 */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm text-left">

        <div className="text-purple-600 text-3xl mb-4">
          “
        </div>

        <p className="text-gray-600 leading-relaxed">
          The reports and analytics help us understand our business
          better and grow faster.
        </p>

        <div className="mt-6">
          <h3 className="font-semibold text-gray-900">
            Sara Khan
          </h3>

          <p className="text-sm text-gray-500">
            Glow & Go
          </p>
        </div>

      </div>


      {/* Testimonial 3 */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm text-left">

        <div className="text-purple-600 text-3xl mb-4">
          “
        </div>

        <p className="text-gray-600 leading-relaxed">
          Best salon management software we've used so far.
          Highly recommended!
        </p>

        <div className="mt-6">
          <h3 className="font-semibold text-gray-900">
            Zain Ali
          </h3>

          <p className="text-sm text-gray-500">
            Elegant Touch
          </p>
        </div>

      </div>

    </div>

  </div>

</section>
{/* How Salon Flow Works */}
<section className="bg-gray-50 py-20 px-6 relative z-10">

  <div className="max-w-6xl mx-auto text-center">

    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
      How Salon Flow Works
    </h2>

    <p className="text-gray-500 mt-3">
      Get started in 3 simple steps.
    </p>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-14">

      {/* Step 1 */}
      <div className="text-center">
        <div className="w-14 h-14 mx-auto rounded-full bg-purple-100 flex items-center justify-center text-purple-600 text-xl font-bold">
          1
        </div>

        <h3 className="text-xl font-semibold text-gray-900 mt-5">
          Sign Up
        </h3>

        <p className="text-gray-500 mt-2">
          Create your account in just a few minutes.
        </p>
      </div>


      {/* Step 2 */}
      <div className="text-center">
        <div className="w-14 h-14 mx-auto rounded-full bg-purple-100 flex items-center justify-center text-purple-600 text-xl font-bold">
          2
        </div>

        <h3 className="text-xl font-semibold text-gray-900 mt-5">
          Set Up Your Salon
        </h3>

        <p className="text-gray-500 mt-2">
          Add your staff, services and preferences.
        </p>
      </div>


      {/* Step 3 */}
      <div className="text-center">
        <div className="w-14 h-14 mx-auto rounded-full bg-purple-100 flex items-center justify-center text-purple-600 text-xl font-bold">
          3
        </div>

        <h3 className="text-xl font-semibold text-gray-900 mt-5">
          Start Managing
        </h3>

        <p className="text-gray-500 mt-2">
          Manage appointments, customers and grow.
        </p>
      </div>

    </div>

  </div>

</section>
{/* Manage Your Salon On The Go */}
<section className="bg-gray-950 py-20 px-6 relative z-10">

  <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

    {/* Left Side */}
    <div>

      <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
        Manage Your Salon
        <br />
        On The Go
      </h2>

      <p className="text-gray-300 mt-5 max-w-lg">
        Access your salon dashboard from any device, anytime.
        Keep your appointments, customers and business under control
        wherever you are.
      </p>

      <div className="flex flex-wrap gap-4 mt-8">

        <button className="border border-gray-600 text-white px-5 py-3 rounded-lg hover:bg-gray-800 transition">
          Download for Android
        </button>

        <button className="border border-gray-600 text-white px-5 py-3 rounded-lg hover:bg-gray-800 transition">
          Download on App Store
        </button>

      </div>

    </div>


    {/* Right Side */}
    <div className="flex justify-center">

      <div className="w-full max-w-md bg-gray-900 border border-purple-500/30 rounded-2xl p-6 shadow-2xl">

        <div className="text-purple-400 font-semibold mb-5">
          SALON FLOW DASHBOARD
        </div>

        <div className="grid grid-cols-3 gap-3">

          <div className="bg-gray-800 rounded-lg p-4 text-center">
            <p className="text-gray-400 text-sm">
              Appointments
            </p>
            <p className="text-white text-2xl font-bold mt-2">
              24
            </p>
          </div>

          <div className="bg-gray-800 rounded-lg p-4 text-center">
            <p className="text-gray-400 text-sm">
              Customers
            </p>
            <p className="text-white text-2xl font-bold mt-2">
              156
            </p>
          </div>

          <div className="bg-gray-800 rounded-lg p-4 text-center">
            <p className="text-gray-400 text-sm">
              Revenue
            </p>
            <p className="text-white text-2xl font-bold mt-2">
              $1,245
            </p>
          </div>

        </div>

        <div className="mt-6 h-40 bg-gray-800 rounded-xl flex items-end gap-3 p-5">

          <div className="bg-purple-600 w-full h-12 rounded"></div>
          <div className="bg-purple-600 w-full h-20 rounded"></div>
          <div className="bg-purple-600 w-full h-16 rounded"></div>
          <div className="bg-purple-600 w-full h-28 rounded"></div>
          <div className="bg-purple-600 w-full h-24 rounded"></div>
          <div className="bg-purple-600 w-full h-32 rounded"></div>

        </div>

      </div>

    </div>

  </div>

</section>
{/* Latest from Our Blog */}
<section className="bg-white py-20 px-6 relative z-10">

  <div className="max-w-6xl mx-auto">

    {/* Heading */}
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">

      <div>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Latest from Our Blog
        </h2>

        <p className="text-gray-500 mt-3">
          Helpful tips and insights for salon owners.
        </p>
      </div>

      <button className="text-purple-600 font-semibold hover:text-purple-700 transition">
        View All Posts →
      </button>

    </div>


    {/* Blog Cards */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">

      {/* Blog 1 */}
      <article className="border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">

        <div className="h-48 bg-purple-100 flex items-center justify-center">
          <span className="text-purple-600 font-semibold">
            Tips & Tricks
          </span>
        </div>

        <div className="p-6">

          <span className="text-sm text-purple-600 font-medium">
            Tips & Tricks
          </span>

          <h3 className="text-xl font-semibold text-gray-900 mt-3">
            5 Ways to Increase Salon Revenue
          </h3>

          <p className="text-gray-500 mt-3">
            Discover simple strategies to attract more customers
            and grow your salon business.
          </p>

          <button className="text-purple-600 font-medium mt-5">
            Read More →
          </button>

        </div>

      </article>


      {/* Blog 2 */}
      <article className="border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">

        <div className="h-48 bg-purple-100 flex items-center justify-center">
          <span className="text-purple-600 font-semibold">
            Business
          </span>
        </div>

        <div className="p-6">

          <span className="text-sm text-purple-600 font-medium">
            Business
          </span>

          <h3 className="text-xl font-semibold text-gray-900 mt-3">
            How to Manage Staff Effectively
          </h3>

          <p className="text-gray-500 mt-3">
            Learn how better staff management can improve
            productivity and customer experience.
          </p>

          <button className="text-purple-600 font-medium mt-5">
            Read More →
          </button>

        </div>

      </article>


      {/* Blog 3 */}
      <article className="border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">

        <div className="h-48 bg-purple-100 flex items-center justify-center">
          <span className="text-purple-600 font-semibold">
            Updates
          </span>
        </div>

        <div className="p-6">

          <span className="text-sm text-purple-600 font-medium">
            Updates
          </span>

          <h3 className="text-xl font-semibold text-gray-900 mt-3">
            New Features in Salon Flow
          </h3>

          <p className="text-gray-500 mt-3">
            Explore the latest features designed to make
            salon management easier.
          </p>

          <button className="text-purple-600 font-medium mt-5">
            Read More →
          </button>

        </div>

      </article>

    </div>

  </div>

</section>
{/* Footer */}
<footer className="bg-[#12002b] text-white py-16 px-6 relative z-10">

  <div className="max-w-7xl mx-auto">

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

      {/* Brand */}
      <div>
        <h2 className="text-2xl font-bold">
          SALON <span className="text-purple-500">FLOW</span>
        </h2>

        <p className="text-gray-400 mt-4 max-w-xs leading-relaxed">
          Simple and powerful salon management software
          built to help your business grow.
        </p>
      </div>


      {/* Product */}
      <div>
        <h3 className="font-semibold text-lg mb-4">
          Product
        </h3>

        <ul className="space-y-3 text-gray-400">
          <li className="hover:text-white cursor-pointer">
            Features
          </li>

          <li className="hover:text-white cursor-pointer">
            Pricing
          </li>

          <li className="hover:text-white cursor-pointer">
            Integrations
          </li>

          <li className="hover:text-white cursor-pointer">
            Updates
          </li>
        </ul>
      </div>


      {/* Company */}
      <div>
        <h3 className="font-semibold text-lg mb-4">
          Company
        </h3>

        <ul className="space-y-3 text-gray-400">
          <li className="hover:text-white cursor-pointer">
            About Us
          </li>

          <li className="hover:text-white cursor-pointer">
            Contact
          </li>

          <li className="hover:text-white cursor-pointer">
            Blog
          </li>

          <li className="hover:text-white cursor-pointer">
            Careers
          </li>
        </ul>
      </div>


      {/* Support */}
      <div>
        <h3 className="font-semibold text-lg mb-4">
          Support
        </h3>

        <ul className="space-y-3 text-gray-400">
          <li className="hover:text-white cursor-pointer">
            Help Center
          </li>

          <li className="hover:text-white cursor-pointer">
            Privacy Policy
          </li>

          <li className="hover:text-white cursor-pointer">
            Terms of Service
          </li>

          <li className="hover:text-white cursor-pointer">
            Security
          </li>
        </ul>
      </div>

    </div>


    {/* Bottom */}
    <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">

      <p className="text-gray-500 text-sm">
        © 2026 Salon Flow. All rights reserved.
      </p>

      <div className="flex gap-5 text-gray-400">

        <span className="hover:text-white cursor-pointer">
          Instagram
        </span>

        <span className="hover:text-white cursor-pointer">
          Facebook
        </span>

        <span className="hover:text-white cursor-pointer">
          LinkedIn
        </span>

      </div>

    </div>

  </div>

</footer>

</main>
    </div>
  );
};

export default Home;