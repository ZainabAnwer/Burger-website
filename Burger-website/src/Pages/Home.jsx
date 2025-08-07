import burgerImg from '../assets/burger1.avif';

function Home() {
  return (
    <div className="page">
      <h1>Welcome to BurgerXpress 🍔</h1>
      <p>Delicious, juicy burgers delivered to your doorstep!</p>
      <img src={burgerImg} alt="burger" style={{ width: "100%", maxWidth: "500px", borderRadius: "10px" }} />
    </div>
  );
}

export default Home;
