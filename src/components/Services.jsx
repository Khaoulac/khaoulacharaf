
function Services({ info }) {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2 style={{ marginBottom: "30px", color:"rgba(246, 204, 137, 0.92)" }}>Our Services</h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "30px",
        }}
      >
        {info.map((item, index) => (
          <div
            key={index}
            style={{
              width: "200px",
              border: "1px solid #ddd",
              borderRadius: "10px",
              overflow: "hidden",
              backgroundColor: "#fff",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src={item.img}
              alt={item.titel}
              style={{
                width: "100%",
                height: "120px",
                objectFit: "cover",
              }}
            />

            <h4 style={{ padding: "10px" }}>{item.title}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;