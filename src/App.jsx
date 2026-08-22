import "./App.css";
import AppRoutes from "./routes/AppRoutes";
import { BrowserRouter } from "react-router-dom";
import Slidebar from "./components/slidebar";

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Slidebar />
        <main className="app-content">
          <AppRoutes />
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;