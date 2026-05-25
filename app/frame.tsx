import FontAwesome from "@expo/vector-icons/FontAwesome";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { router, usePathname } from "expo-router";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

export default function Frame() {
  const pathname = usePathname();

  return (
    // สว่นของเมนูด้านล่างหน้าจอ
    <View style={styles.container}>
      <TouchableOpacity onPress={() => router.replace("/income")}>
        <MaterialCommunityIcons name="cash-plus" size={30} color="white" />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.replace("/home")}>
        <FontAwesome name="home" size={30} color="white" />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.replace("/expenses")}>
        <MaterialCommunityIcons name="cash-minus" size={30} color="white" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 75,

    backgroundColor: "#7fcadc",

    flexDirection: "row",

    justifyContent: "space-around",
    alignItems: "center",

    position: "absolute",
    bottom: 0,

    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,

    paddingBottom: 10,

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: -2,
    },

    shadowOpacity: 0.15,
    shadowRadius: 5,

    elevation: 10,
  },
});
