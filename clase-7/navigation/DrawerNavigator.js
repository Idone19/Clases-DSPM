import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";

import TabNavigator from "./TabNavigator";
import AboutScreen from "../screens/AboutScreen";
import ExitScreen from "../screens/ExitScreen";

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator>

      <Drawer.Screen
        name="Principal"
        component={TabNavigator}
        options={{
          headerShown: false,
        }}
      />

      <Drawer.Screen
        name="Acerca de"
        component={AboutScreen}
      />

      <Drawer.Screen
        name="Salir"
        component={ExitScreen}
      />

    </Drawer.Navigator>
  );
}