
function Chambres({ data }) {
  return (
    <div style={{ padding: "40px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "30px", color:"rgba(237, 187, 108, 0.1)" ,color:"#ecbc8b"}}>Chambres</h2>

      <div style={{ display: "flex", gap: "40px",justifyContent:"center",alignItems:"center", }}>
        {data.map((item, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              border: "1px solid #ddd",
              borderRadius: "10px",
              overflow: "hidden",
              height:"250px",
              width:"400px",
              backgroundColor: "#fff",
              minHeight: "180px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
            }}
          >
            <img
              src={item.img}
              alt={item.titel}
              style={{
                width: "220px",
                height: "100%",
                objectFit: "cover",
              }}
            />

            <div style={{ padding: "20px", flex: 1 }}>
              <h3 style={{ marginBottom: "10px" }}>{item.titel}</h3>

              <p style={{ marginBottom: "10px", fontWeight: "bold" }}>
                {item.price}
              </p>

              <p style={{ marginBottom: "15px", color: "#555" }}>
                {item.desc}
              </p>

              <button
                style={{
                  padding: "10px 15px",
                  backgroundColor: "#edb582",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Chambres;