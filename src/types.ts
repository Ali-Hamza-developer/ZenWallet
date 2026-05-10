/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type TransactionType = 'income' | 'expense';

export type Category = 
  | 'Food' 
  | 'Transport' 
  | 'Shopping' 
  | 'Bills' 
  | 'Other' 
  | 'Work' 
  | 'Entertainment'
  | 'Health';

export interface Transaction {
  id: string;
  name: string;
  amount: number;
  category: Category;
  date: string;
  type: TransactionType;
}

export interface Budget {
  category: Category;
  limit: number;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  icon: string;
}

export interface BillNotification {
  id: string;
  name: string;
  dueDate: string;
  amount: number;
  isPaid: boolean;
}
