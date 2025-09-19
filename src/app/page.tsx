export default function Home() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "30px" }}>
      
      {/* Heading */}
      <h1 style={{ fontSize: "32px", fontWeight: "bold", marginBottom: "20px", textAlign: "center", color: "#1e3a8a" }}>
        Crisis Management Services
      </h1>

      {/* Medium Size Image */}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: "30px" }}>
        <img
          src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"
          alt="Crisis Management"
          style={{ width: "500px", height: "300px", objectFit: "cover", borderRadius: "8px" }}
        />
      </div>

      {/* Contact Us Section */}
      <section style={{ maxWidth: "500px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "15px", color: "#333" }}>
          Contact Us
        </h2>
        <form style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <input
            type="text"
            placeholder="Your Name"
            style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "5px" }}
          />
          <input
            type="email"
            placeholder="Your Email"
            style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "5px" }}
          />
          <textarea
            placeholder="Your Message"
            style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "5px", height: "100px" }}
          ></textarea>
          <button
            type="submit"
            style={{
              background: "#1e3a8a",
              color: "white",
              padding: "12px",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontWeight: "bold"
            }}
          >
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
}
