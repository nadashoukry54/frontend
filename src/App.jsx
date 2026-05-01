import Login from "./pages/Login";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Profile from "./pages/Profile";
import ProtectedRoute from "./Route/ProtectedRoute";
import { AuthProviderReducer } from "./context/AuthContextReducer";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Search from "./pages/Search";
// import { AuthProvider } from "./context/AuthContext";
const queryClient = new QueryClient();
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProviderReducer>
        {/* <AuthProvider> */}
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/search"
              element={
                <ProtectedRoute>
                  <Search />
                </ProtectedRoute>
              }
            />
          </Routes>
        </BrowserRouter>
        {/* </AuthProvider> */}
      </AuthProviderReducer>
    </QueryClientProvider>
  );
}

export default App;
