import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../screens/LoginScreen";
import SignupScreen from "../screens/SignupScreen";
import HomeScreen from "../screens/HomeScreen";
import AddNoteScreen from "../screens/AddNoteScreen";
import ViewNoteScreen from "../screens/ViewNoteScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>

        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Signup"
          component={SignupScreen}
          options={{ title: "Create Account" }}
        />

        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "My Notes" }}
        />

        <Stack.Screen
          name="AddNote"
          component={AddNoteScreen}
          options={{ title: "Add / Edit Note" }}
        />

        <Stack.Screen
          name="ViewNote"
          component={ViewNoteScreen}
          options={{ title: "View Note" }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
