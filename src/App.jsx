import { ToastContainer } from "react-toastify/unstyled";
import "./App.css";
import Footer from "./components/common/footer/Footer";
import Header from "./components/common/header/Header";
import AppRoutes from "./routes/AppRoutes";
import "./theme.css";
import Background from "./components/common/background/Background";

function App() {

  return (
    <div className="App">
      <Background />
      <div className="content-wrapper">
        <Header />
        <main tabIndex={-1}>
          <AppRoutes />
        </main>
        <Footer />
        <ToastContainer />
      </div>
    </div>
  );
}

export default App;
