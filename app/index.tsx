import { router } from "expo-router";
import React, { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  // หน่วงเวลา 3 วิ แล้วเปิดไปหน้า Welcome แบบย้อนกลับไม่ได้
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/welcome");
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  //--------------------------------------------
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.txt1}>Money Tracking</Text>

        <Text style={styles.txt2}>บันทึกรายรับ - รายจ่ายของฉัน</Text>

        <View style={styles.line} />

        <Text style={styles.txt3}>Created by 6852D10009</Text>

        <Text style={styles.txt4}>- SAU -</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#7fcadc",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  card: {
    width: "100%",
    backgroundColor: "#ffffff",
    borderRadius: 25,
    paddingVertical: 50,
    paddingHorizontal: 25,

    alignItems: "center",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 5,
    },

    shadowOpacity: 0.2,
    shadowRadius: 10,

    elevation: 10,
  },

  txt1: {
    fontFamily: "Kanit_700Bold",
    fontSize: 32,
    color: "#2E8B83",
    marginBottom: 10,
  },

  txt2: {
    fontFamily: "Kanit_400Regular",
    fontSize: 18,
    color: "#555",
    marginBottom: 25,
  },

  line: {
    width: "60%",
    height: 2,
    backgroundColor: "#7fcadc",
    marginBottom: 25,
    borderRadius: 10,
  },

  txt3: {
    fontFamily: "Kanit_400Regular",
    fontSize: 15,
    color: "#777",
  },

  txt4: {
    fontFamily: "Kanit_700Bold",
    fontSize: 18,
    color: "#2E8B83",
    marginTop: 5,
  },
});
