export default function Nav() {
  return (
    <>
      <nav
        style={{
          backgroundColor: "#023e8a",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 50px",
        }}
      >
        <h1 style={{ color: "white" }}>Logo</h1>
        <h1 style={{ color: "white" }}>Hôtel Lumiére</h1>
        <div style={{ display: "flex", gap: "20px" }}>
          <a href="" style={{ color: "white", textDecoration: "none" }}>
            Acculle
          </a>
          <a href="" style={{ color: "white", textDecoration: "none" }}>
            Chambres
          </a>
          <a href="" style={{ color: "white", textDecoration: "none" }}>
            Services
          </a>
          <a href="" style={{ color: "white", textDecoration: "none" }}>
            Contact
          </a>
        </div>
        <a href="" style={{ color: "white", textDecoration: "none",backgroundColor:"#ff7b00",padding:"10px 30px",fontSize:"20px",fontWeight:"bold" }}>
          Connucion
        </a>
      </nav>
    </>
  );
}
