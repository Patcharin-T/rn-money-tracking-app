export type MoneyTrackingApp = {
  id: string;
  title: string;
  amount: number;
  type: "income" | "expense";
  created_at: string;
  user_id?: string;
};
