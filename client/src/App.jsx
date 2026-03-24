import { useEffect, useState } from "react";
import api from "./api/axios";

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    const fetchHealth = async () => {
      try {
        const response = await api.get("/health");
        setMessage(response.data.message);
      } catch (error) {
        setMessage("Failed to connect to server");
      }
    };

    fetchHealth();
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">Expense Tracker</h1>
      <p className="text-lg">{message}</p>
    </div>
  );
}

export default App;