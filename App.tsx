import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "./screen/LoginScreen";
import HomeScreen from "./screen/HomeScreen";
import DateTimePickerScreen from "./screen/DateTimePicker";
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="DateTimePickerScreen"
          component={DateTimePickerScreen}
          options={{
            title: "Datetimepicker",
            headerBackVisible: false,
            headerShown: true,
          }}
        />
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: "Trang chủ",
            headerBackVisible: false,
            headerShown: true,
          }}
        />
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{
            title: "Đăng nhập",
            headerBackVisible: false,
            headerShown: true,
          }}
        />
       
      </Stack.Navigator>
    </NavigationContainer>
  );
}
