import { Link } from "react-router-dom"

export default function Navbar() {

  return (

    <nav className="flex justify-between items-center p-6 bg-gray-900 text-white">

      <h1 className="text-xl font-bold hover:text-yellow-400 transition">
        My Portfolio
      </h1>

      <ul className="flex gap-6">

        <li>
          <Link
            to="/"
            className="hover:text-yellow-400 transition duration-300"
          >
            Home
          </Link>
        </li>

        <li>
          <Link
            to="/about"
            className="hover:text-yellow-400 transition duration-300"
          >
            About
          </Link>
        </li>

        <li>
          <Link
            to="/projects"
            className="hover:text-yellow-400 transition duration-300"
          >
            Projects
          </Link>
        </li>

        <li>
          <Link
            to="/contact"
            className="hover:text-yellow-400 transition duration-300"
          >
            Contact
          </Link>
        </li>

      </ul>

    </nav>

  )
}