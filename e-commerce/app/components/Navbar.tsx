import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-blue-600 text-white shadow-lg z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold">
              E-Commerce Store
            </Link>
          </div>
          <div className="flex items-center space-x-8">
            <Link href="/" className="hover:text-blue-200 transition-colors duration-200">
              Home
            </Link>
            <Link href="/products" className="hover:text-blue-200 transition-colors duration-200">
              Products
            </Link>
            <Link href="/about" className="hover:text-blue-200 transition-colors duration-200">
              About
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
