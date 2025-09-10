import React, {  createContext, useContext, useState } from "react";

//createContext() -  predefined function to hold the data
//AuthContext - user defined variable that stores in box

const AuthContext = createContext();

// Authprovide  - person who fills the box and let other to use
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); //when nobody logged in

  //login(name) put the user's name inside the box
  const login = (name) => setUser(name);

  //clear the user form the box
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}