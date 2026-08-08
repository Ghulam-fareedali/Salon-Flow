import { useState } from "react";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { NavLink } from "react-router-dom";
import Logo from "../../assets/logos/logo.png";
const Navbar = () => {
const [isOpen, setIsOpen] = useState(false);

  return (
    
  <>
  <nav className="fixed top-0  left-0 w-full z-50 bg-gradient-to-r from-[#09040f]/95 via-[#150b22]/90 to-[#09040f]/95 border-b border-purple-500/10 py-3">
   <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-8 py-1.5">
        {/* Logo */}
       <div className="text-3xl font-bold">
       <img src={Logo} alt="Salon Flow" className="h-20 w-auto" />
        </div>

        {/* Navigation Links */}
       <ul className="hidden lg:flex gap-8">
         <NavLink
  to="/"
  className={({ isActive }) =>
    isActive
      ? "text-violet-500 font-semibold"
      : "text-white hover:text-violet-500 transition duration-300"
  }
>
Home</NavLink>
          <NavLink
  to="/services"
  className={({ isActive }) =>
    isActive
      ? "text-violet-500 font-semibold"
      : "text-white hover:text-violet-500 transition duration-300"
  }
>
  Services
</NavLink>
          <NavLink
  to="/pricing"
  className={({ isActive }) =>
    isActive
      ? "text-violet-500 font-semibold"
      : "text-white hover:text-violet-500 transition duration-300"
  }
>
  Pricing
</NavLink>
          <NavLink
  to="/about"
  className={({ isActive }) =>
    isActive
      ? "text-violet-500 font-semibold"
      : "text-white hover:text-violet-500 transition duration-300"
  }
>
  About
</NavLink>
          <NavLink
  to="/contact"
  className={({ isActive }) =>
    isActive
      ? "text-violet-500 font-semibold"
      : "text-white hover:text-violet-500 transition duration-300"
  }
>
  Contact
</NavLink>
        </ul>

        {/* Buttons */}
       <div className="hidden lg:flex gap-4">
          <button>Login</button>
          <button>Get Started</button>
        </div>
          {/* Mobile Menu Icon */}
    <div
  className="lg:hidden text-3xl cursor-pointer"
  onClick={() => setIsOpen(!isOpen)}
>
  {isOpen ? <HiOutlineX /> : <HiOutlineMenu />}
</div>
      </div>
    </nav>
    {isOpen && (
  <div className="lg:hidden fixed top-0 left-0 w-full h-screen bg-black px-8 py-24 space-y-8 z-40">
    <p className="cursor-pointer hover:text-violet-500 transition duration-300">Home</p>
    <p className="cursor-pointer hover:text-violet-500 transition duration-300">Services</p>
    <p className="cursor-pointer hover:text-violet-500 transition duration-300">Pricing</p>
    <p className="cursor-pointer hover:text-violet-500 transition duration-300">About</p>
    <p className="cursor-pointer hover:text-violet-500 transition duration-300">Contact</p>
    <p className="cursor-pointer hover:text-violet-500 transition duration-300">Login</p>

    <button className="bg-violet-600 px-5 py-2 rounded-lg hover:bg-violet-700 transition duration-300">
      Get Started
    </button>
  </div>
)}
</>
  );
};

export default Navbar;