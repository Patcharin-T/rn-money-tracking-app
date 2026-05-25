import Frame from "@/app/frame";
import { supabase } from "@/services/supabase";

import React, { useEffect, useState } from "react";

import { FlatList, StyleSheet, Text, View } from "react-native";

export default function Home() {
  const [transactions, setTransactions] = useState<any[]>([]);

  const [incomeTotal, setIncomeTotal] = useState(0);

  const [expenseTotal, setExpenseTotal] = useState(0);

  useEffect(() => {
    fetchTransactions();
  }, []);

  // โหลดข้อมูลทั้งหมด
  const fetchTransactions = async () => {
    const { data, error } = await supabase
      .from("money_tracking_app")
      .select("*")
      .order("id", {
        ascending: false,
      });

    if (error) {
      console.log(error);
      return;
    }

    setTransactions(data);

    const income = data
      .filter((item) => item.type === "income")
      .reduce((sum, item) => sum + Number(item.amount), 0);

    const expense = data
      .filter((item) => item.type === "expense")
      .reduce((sum, item) => sum + Number(item.amount), 0);

    setIncomeTotal(income);
    setExpenseTotal(expense);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.appTitle}>Money Tracking</Text>

        {/* Balance Card */}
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

      {/* รายการ */}
      <View style={styles.content}>
        <Text style={styles.sectionTitle}>รายการทั้งหมด</Text>

        <FlatList
          data={transactions}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: 120,
          }}
          renderItem={({ item }) => (
            <View style={styles.transactionCard}>
              <View>
                <Text style={styles.itemTitle}>{item.title}</Text>

                <Text style={styles.itemType}>
                  {item.type === "income" ? "รายรับ" : "รายจ่าย"}
                </Text>
              </View>

              <Text
                style={[
                  styles.amount,
                  {
                    color: item.type === "income" ? "green" : "red",
                  },
                ]}
              >
                {item.type === "income" ? "+" : "-"}
                {Number(item.amount).toLocaleString()}
              </Text>
            </View>
          )}
        />
      </View>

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
    flex: 1,
    padding: 20,
  },

  sectionTitle: {
    fontFamily: "Kanit_700Bold",
    fontSize: 24,
    color: "#2E8B83",
    marginBottom: 20,
    textAlign: "center",
  },

  transactionCard: {
    backgroundColor: "#fff",

    borderRadius: 15,

    padding: 15,

    marginBottom: 15,

    flexDirection: "row",

    justifyContent: "space-between",

    alignItems: "center",

    elevation: 3,
  },

  itemTitle: {
    fontFamily: "Kanit_700Bold",
    fontSize: 18,
    color: "#333",
  },

  itemType: {
    fontFamily: "Kanit_400Regular",
    fontSize: 14,
    color: "#777",
    marginTop: 5,
  },

  amount: {
    fontFamily: "Kanit_700Bold",
    fontSize: 20,
  },
});
