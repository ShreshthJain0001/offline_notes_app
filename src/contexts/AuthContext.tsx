import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type User = {
  username: string;
  password: string;
};

type AuthContextType = {
  user: User | null;
  signup: (username: string, password: string) => Promise<string | null>;
  login: (username: string, password: string) => Promise<string | null>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  // Load logged-in user on app start
  useEffect(() => {
    const loadUser = async () => {
      const stored = await AsyncStorage.getItem('currentUser');
      if (stored) setUser(JSON.parse(stored));
    };
    loadUser();
  }, []);

  // Save logged-in user
  const saveCurrentUser = async (userObj: User | null) => {
    if (userObj) {
      await AsyncStorage.setItem('currentUser', JSON.stringify(userObj));
    } else {
      await AsyncStorage.removeItem('currentUser');
    }
  };

  // SIGNUP
  const signup = async (username: string, password: string) => {
    const usersRaw = await AsyncStorage.getItem('users');
    const users = usersRaw ? JSON.parse(usersRaw) : {};

    if (users[username]) return 'Username already exists';

    const newUser: User = { username, password };
    users[username] = newUser;

    await AsyncStorage.setItem('users', JSON.stringify(users));
    await saveCurrentUser(newUser);
    setUser(newUser);

    return null; // no error
  };

  // LOGIN
  const login = async (username: string, password: string) => {
    const usersRaw = await AsyncStorage.getItem('users');
    const users = usersRaw ? JSON.parse(usersRaw) : {};

    if (!users[username]) return 'User does not exist';
    if (users[username].password !== password) return 'Incorrect password';

    const loggedInUser = users[username];
    await saveCurrentUser(loggedInUser);
    setUser(loggedInUser);

    return null;
  };

  // LOGOUT
  const logout = async () => {
    await saveCurrentUser(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook for accessing auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
};
