export interface Transaction {
  id: string;
  type: string;
  amount: number;
  date: string;
}

export interface Order {
  id: string;
  item: string;
  status: string;
  price: number;
}

export interface UserData {
  name: string;
  walletBalance: number;
}

export interface AppData {
  user: UserData;
  goFood: { recentOrders: Order[] };
  goPay: { transactions: Transaction[] };
}
