import { useState, useEffect } from "react";
import Login from "./pages/Login";
import Courses from "./pages/Courses";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  function logout() {
    localStorage.clear();
    setUser(null);
  }

  return (
    <>
      {user ? (
        <>
          <p>Welcome, {user.username}</p>
          <button onClick={logout}>Logout</button>
          <Courses user={user} />
        </>
      ) : (
        <Login onLogin={setUser} />
      )}
    </>
  );
}

export default App;
