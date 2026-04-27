function Home() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-evenly",
        gap: "30px",
        padding: "40px",

      }}
    >
      <div>
        <img
          src="https://images.unsplash.com/photo-1568605114967-8130f3a36994"
          alt="House"
          style={{
            width: "700px",
            height: "400px",
            objectFit: "cover",
            borderRadius: "10px",
          }}
        />
      </div>

      <div style={{ maxWidth: "400px" }}>
        <h2 style={{ marginBottom: "15px" }}>Propos</h2>
        <p style={{ marginBottom: "10px", color: "#555" }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt Lorem ipsum dolor sit amet consectetur
          adipisicing elit. Quos, quisquam cumque quo tempore dolorum corrupti
          quas ab soluta aliquid beatae eveniet, optio repellat? Mollitia aut,
          sint fugiat dignissimos molestiae eius exercitationem distinctio quae
          iusto quos quo odit quidem, doloribus possimus molestias maiores nobis
          vitae officiis! Obcaecati, dolorem commodi. Laboriosam, nesciunt.
        </p>
      </div>
    </div>
  );
}

export default Home;
