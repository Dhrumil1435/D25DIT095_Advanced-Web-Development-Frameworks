function Header({ name, color }) {
  return (
    <header style={{ backgroundColor: color, padding: "20px", color: "white" }}>
      <h1>Dhrumil Rana</h1>
      <p>Welcome to My Portfolio</p>
    </header>
  );
}

export default Header;