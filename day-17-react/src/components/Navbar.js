import { NavLink } from "react-router-dom";

const Navbar = () => {
  const linkStyle = ({ isActive }) => ({
    marginRight: "20px",
    textDecoration: "none",
    color: isActive ? "blue" : "black",
    fontWeight: isActive ? "bold" : "normal",
    fontSize: "18px",
  });

  return (
    <nav style={{
      padding: "15px 30px",
      borderBottom: "2px solid #ddd",
      backgroundColor: "#f5f5f5",
      display: "flex",
      alignItems: "center"
    }}>
      <NavLink to="/home" style={linkStyle}>Home</NavLink>
      <NavLink to="/aboutus" style={linkStyle}>About Us</NavLink>
      <NavLink to="/todos" style={linkStyle}>Todos</NavLink>
    </nav>
  );
};

export default Navbar;
