
export interface Expense {
  id: number;
  amount: number;
  category: string;
  date: string; // ISO String for easier sorting
  note: string;
}

export interface CategoryData {
  name: string;
  total: number;
  color: string;
  legendFontColor: string;
  legendFontSize: number;
}

export const CATEGORIES = ['Food', 'Travel', 'Bills', 'Shopping', 'Other'];
