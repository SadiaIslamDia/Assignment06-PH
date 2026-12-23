import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="min-h-screen bg-white text-[#101727]">
      <Navbar cartCount={0} onCartClick={() => {}} />
    </div>
  );
}

export default App;
