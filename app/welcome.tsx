import { router } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Welcome() {
  return (
    <View style={styles.container}>
      {/* ส่วนของรูปโลโก้ */}
      <Image
        source={require("@/assets/images/logo.png")}
        style={styles.imglogo}
        resizeMode="contain"
      />
      {/* ส่วนของชื่อแอพ */}
      <Text style={styles.txttitle}>บันทึก</Text>
      <Text style={styles.txttitle}>รายรับ - รายจ่าย</Text>

      {/* ส่วนของปุ่มเริ่มต้นใช้งาน */}
      <TouchableOpacity
        style={styles.btnstart}
        onPress={() => router.replace("/home")}
        activeOpacity={0.8}
      >
        <Text style={styles.btntxt}>เริ่มต้นใช้งานแอปพลิเคชัน</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4FBFD",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 25,
  },

  imglogo: {
    width: 240,
    height: 240,
    marginBottom: 20,
  },

  txttitle: {
    fontFamily: "Kanit_700Bold",
    fontSize: 32,
    color: "#2E8B83",
    lineHeight: 42,
  },

  btnstart: {
    width: "100%",
    backgroundColor: "#49A6A6",
    paddingVertical: 16,
    borderRadius: 30,
    marginTop: 20,

    justifyContent: "center",
    alignItems: "center",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },

    shadowOpacity: 0.2,
    shadowRadius: 5,

    elevation: 5,
  },

  btntxt: {
    fontFamily: "Kanit_700Bold",
    fontSize: 18,
    color: "#fff",
  },
});
