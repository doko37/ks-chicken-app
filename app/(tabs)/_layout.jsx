import { Colors } from "@/constants/theme";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors["dark"].tint,
        headerShown: false,
        tabBarPosition: "left",
        tabBarShowLabel: true,
        tabBarVariant: "material",
        tabBarLabelPosition: "below-icon",
        tabBarIconStyle: {
          marginBottom: 6,
          height: 30,
          width: 65,
        },
        tabBarStyle: {
          backgroundColor: "#101010",
          borderRight: "none",
        },
        tabBarItemStyle: {
          width: 65,
          justifyContent: "center",
          textAlign: "center",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Orders",
          tabBarIcon: ({ color }) => (
            <MaterialIcons size={28} name="access-time" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: "History",
          tabBarIcon: ({ color }) => (
            <MaterialIcons size={28} name="history" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="adjustTime"
        options={{
          title: "Add Time",
          tabBarIcon: ({ color }) => (
            <MaterialIcons size={28} name="more-time" color={color} />
          ),
        }}
      />
      {/* <Tabs.Screen
        name="storeHours"
        options={{
          title: "Hours",
          tabBarIcon: ({ color }) => (
            <MaterialIcons size={28} name="edit-calendar" color={color} />
          ),
        }}
      /> */}
    </Tabs>
  );
}
