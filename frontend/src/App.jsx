import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_20%_20%,#d9f99d_0%,#f8fafc_35%,#eef2ff_70%,#f8fafc_100%)] text-slate-900">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl px-4 py-6">
        <AppRoutes />
      </main>
      <Footer />
    </div>
  );
}

export default App;
