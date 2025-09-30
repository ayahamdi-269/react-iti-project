import { createContext, useContext, useState, useEffect } from 'react';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("currentUser"));
    if (savedUser) {
      setUser(savedUser);
    }
  }, []);

 
  const signup = (username, password) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const exists = users.find(u => u.username === username);

    if (exists) {
      return { success: false, message: "User already exists" };
    }

    const newUser = { username, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    return { success: true, message: "Signup successful" };
  };


  const login = (username, password) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const validUser = users.find(u => u.username === username && u.password === password);

    if (validUser) {
      setUser({ username });
      localStorage.setItem("currentUser", JSON.stringify({ username }));
      return true;
    }
    return false;
  };

  
  const logout = () => {
    setUser(null);
    localStorage.removeItem("currentUser");
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('Must be used inside the useAuth AuthProvider');
  return context;
};
