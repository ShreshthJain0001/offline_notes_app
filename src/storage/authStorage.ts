import AsyncStorage from "@react-native-async-storage/async-storage";

export const signupUser = async (username: string, password: string) => {
  const users = await AsyncStorage.getItem("users");
  const parsed = users ? JSON.parse(users) : {};

  if (parsed[username]) {
    return { success: false, message: "Username already exists!" };
  }

  parsed[username] = { password };
  await AsyncStorage.setItem("users", JSON.stringify(parsed));
  return { success: true };
};

export const loginUser = async (username: string, password: string) => {
  const users = await AsyncStorage.getItem("users");
  const parsed = users ? JSON.parse(users) : {};

  if (!parsed[username]) {
    return { success: false, message: "User not found" };
  }

  if (parsed[username].password !== password) {
    return { success: false, message: "Incorrect password" };
  }

  await AsyncStorage.setItem("currentUser", username);
  return { success: true };
};

export const logoutUser = async () => {
  await AsyncStorage.removeItem("currentUser");
};
