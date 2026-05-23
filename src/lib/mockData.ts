import type { AppData } from "@/types";

// This functions as your local database instance inside the server runtime context
export const mockSuperAppData: AppData = {
  user: {
    name: "Alex",
    walletBalance: 150.0,
  },
  goFood: {
    recentOrders: [
      { id: "f1", item: "Spicy Ramen", status: "Delivered", price: 14.5 },
      { id: "f2", item: "Iced Latte", status: "Preparing", price: 5.2 },
    ],
  },
  goPay: {
    transactions: [
      { id: "t1", type: "Transfer to Sarah", amount: -25.0, date: "Today" },
      { id: "t2", type: "Top Up", amount: 50.0, date: "Yesterday" },
    ],
  },
};

// Simulated database queries
export async function getAppData() {
  return mockSuperAppData;
}

export async function processPayment(amount: number) {
  if (isNaN(amount) || amount <= 0) {
    throw new Error("Invalid amount");
  }
  if (mockSuperAppData.user.walletBalance < amount) {
    throw new Error("Insufficient funds");
  }
  mockSuperAppData.user.walletBalance -= amount;

  // Record transaction
  mockSuperAppData.goPay.transactions.unshift({
    id: `t-${Date.now()}`,
    type: "Send Money Demo",
    amount: -amount,
    date: "Just Now",
  });

  return mockSuperAppData;
}
