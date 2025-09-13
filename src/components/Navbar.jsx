import Link from "next/link";
import LogoutButton from "./LogoutButton";

export const Navbar = ({ user_data }) => (
  <nav className="w-full flex items-center justify-between p-4 shadow-sm border-b">
    <div className="flex items-center space-x-4">
      <div className="text-xl font-bold text-gray-800">Next.js Auth Demo</div>
    </div>
    <div className="flex items-center space-x-4">
      {!user_data ? (
        <>
          <Link
            href="/login"
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-indigo-600 focus:outline-none"
          >
            Login
          </Link>
          <Link
            href="/signup"
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-indigo-600 focus:outline-none"
          >
            Signup
          </Link>
        </>
      ) : (
        <>
          <Link
            href="/"
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-indigo-600 focus:outline-none"
          >
            Home
          </Link>
          <Link
            href="/dashboard"
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-indigo-600 focus:outline-none"
          >
            Dashboard
          </Link>
          <LogoutButton />
        </>
      )}
    </div>
  </nav>
);
