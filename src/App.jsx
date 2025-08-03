import { QueryClientProvider } from "@tanstack/react-query";
import AuthForm from "./components/AuthForm";
import Header from "./components/Header";
import { queryClient } from "./util/apis";
import { useEffect, useState } from "react";
import GenerateImage from "./components/GenerateImage";

function App() {
  const [auth, setAuth] = useState({});
  const [isAuth, setIsAuth] = useState(true);

  useEffect(() => {
    const checkInterval = setInterval(() => {
      const token = localStorage.getItem("token");
      const user = localStorage.getItem("user");

      if (isExpired() || !token || !user) {
        handleClear();
      } else {
        setAuth({ token, user: JSON.parse(user) });
        setIsAuth(true);
      }
    }, 100);

    return () => clearInterval(checkInterval);
  }, []);

  function isExpired() {
    const expiredAt = localStorage.getItem("expiredAt");
    if (!expiredAt) return true;
    return new Date().getTime() > parseInt(expiredAt);
  }

  function handleClear() {
    localStorage.clear();
    setAuth({});
    setIsAuth(false);
  }

  return (
    <QueryClientProvider client={queryClient}>
      <div className="bg-stone-800 text-white min-h-screen">
        <Header />
        <main className="mt-12 max-w-7xl mx-auto">
          {!isAuth && <AuthForm />}
          {isAuth && <GenerateImage auth={auth} />}
        </main>
      </div>
    </QueryClientProvider>
  );
}

export default App;
