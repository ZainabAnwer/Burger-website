function Contact() {
  return (
    <div className="page">
      <h1>Contact Us</h1>
      <form style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        maxWidth: "500px"
      }}>
        <input type="text" placeholder="Your Name" required style={{ padding: "0.5rem" }} />
        <input type="email" placeholder="Your Email" required style={{ padding: "0.5rem" }} />
        <textarea placeholder="Your Message" rows="5" style={{ padding: "0.5rem" }}></textarea>
        <button type="submit" style={{
          padding: "0.7rem",
          backgroundColor: "#d84315",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}>
          Send Message
        </button>
      </form>
    </div>
  );
}

export default Contact;
