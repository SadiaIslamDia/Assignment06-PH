import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Stats from "./components/Stats";

function App() {
  return (
    <div className="min-h-screen bg-white text-[#101727]">
      <Navbar cartCount={0} onCartClick={() => {}} />
      <Banner />
      <Stats />
    </div>
  );
}

export default App;
