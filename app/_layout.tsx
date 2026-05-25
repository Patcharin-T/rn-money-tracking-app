import {
  Kanit_400Regular,
  Kanit_700Bold,
  useFonts,
} from "@expo-google-fonts/kanit";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

export default function RootLayout() {
  //โหลดฟ้อน Kanit
  const [fontsLoadad] = useFonts({
    Kanit_400Regular,
    Kanit_700Bold,
  });

  useEffect(() => {
    async function prepare() {
      if (fontsLoadad) {
        await SplashScreen.hideAsync();
      }
    }
    prepare();
  }, [fontsLoadad]);
  if (!fontsLoadad) {
    return null;
  }

  //-----------------------------------------------------------
  return (
    <Stack
      // ตกแต่ง Header
      screenOptions={{
        headerStyle: {
          backgroundColor: "#ffff",
        },
        headerTitleStyle: {
          fontFamily: "Kanit_700Bold",
          fontSize: 25,
          color: "#7fcadc",
        },
        headerTitleAlign: "center",
        headerTintColor: "#fff",
        headerBackButtonDisplayMode: "minimal",
      }}
    >
      {/* หน้า index/welcome ไม่มี Header  */}
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="welcome" options={{ headerShown: false }} />
      {/* หน้าอื่นๆมีTitle */}
      <Stack.Screen name="home" options={{ title: "หน้าหลัก" }} />
      <Stack.Screen name="income" options={{ title: "บันทึกรายรับ" }} />
      <Stack.Screen name="expenses" options={{ title: "บันทึกรายจ่าย" }} />
    </Stack>
  );
}
