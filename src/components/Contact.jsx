function Contact() {
  return (
    <div
      style={{
        width: "100%",
        padding: "40px",
        backgroundColor: "#f5f5f5",
      }}
    >
      <form
        style={{
          width: "100%",
          padding: "25px",
          borderRadius: "10px",
          backgroundColor: "#fff",
          boxShadow: "0 4px 10px rgba(237, 187, 108, 0.1)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px",color:"#ecbc8b"}}>
          Contact Us
        </h2>

        <div style={{ marginBottom: "15px" }}>
          <h4 style={{ marginBottom: "10px" }}>Name</h4>
          <div style={{ display: "flex", gap: "10px" }}>
            <input
              type="text"
              placeholder="First Name"
              style={{
                flex: 1,
                padding: "12px",
                border: "1px solid rgba(237, 187, 108, 0.1)",
                borderRadius: "5px",
              }}
            />
            <input
              type="text"
              placeholder="Last Name"
              style={{
                flex: 1,
                padding: "12px",
                border: "1px solid rgba(237, 187, 108, 0.1)",
                borderRadius: "5px",
              }}
            />
          </div>
        </div>

        <div style={{ marginBottom: "15px" }}>
          <h4 style={{ marginBottom: "10px" }}>Email</h4>
          <div style={{ display: "flex", gap: "10px" }}>
            <input
              type="email"
              placeholder="Email"
              style={{
                flex: 1,
                padding: "12px",
                border: "1px solid rgba(237, 187, 108, 0.1)",
                borderRadius: "5px",
              }}
            />
            <input
              type="email"
              placeholder="Confirm Email"
              style={{
                flex: 1,
                padding: "12px",
                border: "1px solidrgba(237, 187, 108, 0.1)",
                borderRadius: "5px",
              }}
            />
          </div>
        </div>

        <div style={{ marginBottom: "20px" }}>
          <h4 style={{ marginBottom: "10px" }}>Phone</h4>
          <div style={{ display: "flex", gap: "10px" }}>
            <input
              type="text"
              placeholder="+212"
              style={{
                width: "100px",
                padding: "12px",
                border: "1px solid rgba(245, 207, 146, 0.98)",
                borderRadius: "5px",
              }}
            />
            <input
              type="tel"
              placeholder="Phone Number"
              style={{
                flex: 1,
                padding: "12px",
                border: "1px solid rgba(237, 187, 108, 0.1)",
                borderRadius: "5px",
              }}
            />
          </div>
        </div>

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#ecbc8b",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Send Message
        </button>
      </form>
    </div>
  );
}

export default Contact;