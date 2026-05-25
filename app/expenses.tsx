import Frame from "@/app/frame";
import { supabase } from "@/services/supabase";
import React, { useEffect, useState } from "react";

import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Expenses() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const [incomeTotal, setIncomeTotal] = useState(0);

  const [expenseTotal, setExpenseTotal] = useState(0);

  const currentDate = new Date().toLocaleDateString("th-TH", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  useEffect(() => {
    fetchSummary();
  }, []);

  // โหลดข้อมูล
  const fetchSummary = async () => {
    const { data, error } = await supabase
      .from("money_tracking_app")
      .select("*");

    if (error) {
      console.log(error);
      return;
    }

    const income = data
      .filter((item) => item.type === "income")
      .reduce((sum, item) => sum + Number(item.amount), 0);

    const expense = data
      .filter((item) => item.type === "expense")
      .reduce((sum, item) => sum + Number(item.amount), 0);

    setIncomeTotal(income);
    setExpenseTotal(expense);
  };

  // เพิ่มเงินออก
  const handleAddExpense = async () => {
    if (!title || !amount) {
      Alert.alert("แจ้งเตือน", "กรุณากรอกข้อมูลให้ครบ");
      return;
    }

    const { error } = await supabase.from("money_tracking_app").insert([
      {
        title: title,
        amount: Number(amount),
        type: "expense",
      },
    ]);

    if (error) {
      Alert.alert("เกิดผิดพลาด กรุณาลองใหม่อีกครั้ง", error.message);
      return;
    }

    Alert.alert("สำเร็จ", "บันทึกเงินออกเรียบร้อย");

    setTitle("");
    setAmount("");

    fetchSummary();
  };

  return (
    <View style={styles.container}>
      {/* ส่วนของ Header */}
      <View style={styles.header}>
        <Text style={styles.appTitle}>Money Tracking</Text>

        <View style={styles.balanceCard}>
          <Text style={styles.balanceTitle}>ยอดเงินคงเหลือ</Text>

          <Text style={styles.balanceAmount}>
            {(incomeTotal - expenseTotal).toLocaleString()} บาท
          </Text>

          <View style={styles.summaryRow}>
            <View>
              <Text style={styles.summaryLabel}>รายรับรวม</Text>

              <Text style={styles.summaryValue}>
                {incomeTotal.toLocaleString()}
              </Text>
            </View>

            <View>
              <Text style={styles.summaryLabel}>รายจ่ายรวม</Text>

              <Text style={styles.summaryValue}>
                {expenseTotal.toLocaleString()}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* ส่วนของ Content */}
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.date}>วันที่ {currentDate}</Text>

        <Text style={styles.sectionTitle}>บันทึกรายจ่าย</Text>

        {/* ส่วนของช่องป้อนข้อมูล */}
        {/* ป้อนข้อมูลรายการเงินออก */}
        <TextInput
          placeholder="รายการเงินออก"
          style={styles.input}
          value={title}
          onChangeText={setTitle}
        />
        {/* ป้อนข้อมูลจำนวนเงินออก */}
        <TextInput
          placeholder="จำนวนเงิน"
          style={styles.input}
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
        />
        {/* ส่วนของปุ่มบันทึกข้อมูล */}
        <TouchableOpacity style={styles.button} onPress={handleAddExpense}>
          <Text style={styles.buttonText}>บันทึกเงินออก</Text>
        </TouchableOpacity>
      </ScrollView>

      <Frame />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },

  header: {
    backgroundColor: "#7fcadc",

    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 90,

    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  appTitle: {
    fontFamily: "Kanit_700Bold",
    fontSize: 24,
    color: "#fff",
    textAlign: "center",
  },

  balanceCard: {
    backgroundColor: "#7cb5c3",

    borderRadius: 20,

    padding: 20,

    marginTop: 20,

    elevation: 5,
  },

  balanceTitle: {
    fontFamily: "Kanit_400Regular",
    fontSize: 16,
    color: "#fff",
    textAlign: "center",
  },

  balanceAmount: {
    fontFamily: "Kanit_700Bold",
    fontSize: 30,
    color: "#fff",
    textAlign: "center",
    marginTop: 5,
  },

  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },

  summaryLabel: {
    fontFamily: "Kanit_400Regular",
    color: "#dff7f7",
    fontSize: 14,
  },

  summaryValue: {
    fontFamily: "Kanit_700Bold",
    color: "#fff",
    fontSize: 20,
    marginTop: 5,
  },

  content: {
    padding: 20,
    paddingBottom: 120,
  },

  date: {
    fontFamily: "Kanit_700Bold",
    fontSize: 20,
    textAlign: "center",
    marginBottom: 20,
    color: "#333",
  },

  sectionTitle: {
    fontFamily: "Kanit_700Bold",
    fontSize: 24,
    textAlign: "center",
    color: "#7fcadc",
    marginBottom: 25,
  },

  input: {
    backgroundColor: "#fff",

    borderWidth: 1,
    borderColor: "#7fcadc",

    borderRadius: 12,

    paddingHorizontal: 15,

    height: 55,

    marginBottom: 18,

    fontFamily: "Kanit_400Regular",
    fontSize: 16,
  },

  button: {
    backgroundColor: "#7fcadc",

    height: 58,

    borderRadius: 50,

    justifyContent: "center",
    alignItems: "center",

    marginTop: 10,

    elevation: 5,
  },

  buttonText: {
    fontFamily: "Kanit_700Bold",
    fontSize: 18,
    color: "#fff",
  },
});
