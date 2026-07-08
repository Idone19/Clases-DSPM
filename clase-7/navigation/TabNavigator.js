import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "../screens/HomeScreen";
import ProfileScreen from "../screens/ProfileScreen";
import SettingsScreen from "../screens/SettingsScreen";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: {
          backgroundColor: "#6200ee",
        },

        headerTintColor: "#fff",

        headerTitleAlign: "center",

        tabBarActiveTintColor: "#6200ee",

        tabBarStyle: {
          backgroundColor: "#f2f2f2",
        },

        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === "Inicio") {
            iconName = "home";
          } else if (route.name === "Perfil") {
            iconName = "person";
          } else {
            iconName = "settings";
          }

          return (
            <Ionicons
              name={iconName}
              color={color}
              size={size}
            />
          );
        },
      })}
    >
      <Tab.Screen
        name="Inicio"
        component={HomeScreen}
      />

      <Tab.Screen
        name="Perfil"
        component={ProfileScreen}
      />

      <Tab.Screen
        name="Configuración"
        component={SettingsScreen}
      />
    </Tab.Navigator>
  );
}