import { createContext, useContext, useReducer } from "react";
// Create context object
const AuthContextReducer = createContext();

// 1-> initial state
const initialState = {
  token: localStorage.getItem("token") || null,
  isAuthenticated: !!localStorage.getItem("token"),
};

// 2-> Pure Reducer function
function authReducer(state, action) {
  switch (action.type) {
    case "LOGIN":
      return {
        ...state,
        token: action.payload,
        isAuthenticated: true,
      };

    case "LOGOUT":
      return {
        ...state,
        token: null,
        isAuthenticated: false,
      };

    default:
      return state;
  }
}

// WRONG
//   function reducer(state, action) {
//   state.count++; //mutating state
//   return state;
// }
// CORRECT
//  function reducer(state, action) {
//   return {
//     ...state,
//     count: state.count + 1,
//   };
// }

//create Auth Provider
export function AuthProviderReducer({ children }) {
  // 3 -> useReducer hook
  const [state, dispatch] = useReducer(authReducer, initialState);

  const login = (token) => {
    localStorage.setItem("token", token);
    dispatch({
      type: "LOGIN",
      payload: token,
    });
  };

  const logout = () => {
    localStorage.removeItem("token");
    dispatch({
      type: "LOGOUT",
    });
  };
  return (
    <AuthContextReducer.Provider
      value={{
        token: state.token,
        isAuthenticated: state.isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContextReducer.Provider>
  );
}
//custom hook
//to get access to provider values.
export const useAuthReducer = () => {
  const context = useContext(AuthContextReducer);
  if (!context) {
    throw new Error("useAuth is used outside AuthProvider!");
  }
  return context;
};
