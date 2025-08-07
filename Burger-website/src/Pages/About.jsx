import aboutImg from '../assets/about.avif';

function About() {
  return (
    <div className="page">
      <h1>About Us</h1>
      <p>We’ve been grilling the best burgers since 2010.</p>
      <img src={aboutImg} alt="about us" style={{ width: "100%", maxWidth: "500px", borderRadius: "10px" }} />
    </div>
  );
}

export default About;
