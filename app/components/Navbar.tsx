import { NavLink } from "react-router";

export default function Navbar() {
  const links = [
    { name: "Home", to: "/" },
    { name: "About Me", to: "/about" },
    { name: "My Projects", to: "/project" },
  ];

  return (
    <div className="flex flex-row gap-16 p-4 w-full justify-center">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) =>
            isActive
              ? "font-semibold text-blue-700"
              : "text-gray-500 hover:text-gray-300"
          }
        >
          {link.name}
        </NavLink>
      ))}
    </div>
  );
}
