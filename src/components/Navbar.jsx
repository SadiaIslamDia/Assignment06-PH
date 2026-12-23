import { useState } from "react";

const Navbar = ({ cartCount = 0, onCartClick }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "Products", href: "#products" },
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#f2f2f2]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-[92px] flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-xl bg-brand-gradient flex items-center justify-center text-white font-extrabold text-lg">
            D
          </span>
          <span className="text-2xl font-extrabold text-brand-gradient tracking-tight">
            DigiTools
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[16px] font-semibold text-[#101727] hover:text-[#4f39f6] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4 sm:gap-6">
          <button
            type="button"
            onClick={onCartClick}
            aria-label="Shopping Cart"
            className="relative p-2 rounded-full hover:bg-[#f9fafc] transition-colors cursor-pointer"
          >
            <img
              src="/assets/products/shopping-cart.png"
              alt="Cart"
              className="w-5 h-5 object-contain"
            />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1.5 rounded-full bg-brand-gradient text-white text-xs font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          <a
            href="#pricing"
            className="hidden sm:inline-block text-[16px] font-semibold text-[#101727] hover:text-[#4f39f6] transition-colors"
          >
            Login
          </a>

          <a
            href="#products"
            className="hidden sm:inline-flex items-center justify-center bg-brand-gradient text-white text-[16px] font-semibold px-5 py-2.5 rounded-full hover:opacity-95 transition-opacity"
          >
            Get Started
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 rounded-lg border border-[#f2f2f2] text-[#101727]"
            aria-label="Toggle Menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="lg:hidden border-t border-[#f2f2f2] bg-white px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block text-[16px] font-semibold text-[#101727] hover:text-[#4f39f6]"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 flex items-center gap-4">
            <a
              href="#pricing"
              onClick={() => setMenuOpen(false)}
              className="text-[16px] font-semibold text-[#101727]"
            >
              Login
            </a>
            <a
              href="#products"
              onClick={() => setMenuOpen(false)}
              className="bg-brand-gradient text-white text-[16px] font-semibold px-5 py-2.5 rounded-full"
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
