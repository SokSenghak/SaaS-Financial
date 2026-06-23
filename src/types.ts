/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type InvoiceStatus = 'Paid' | 'Pending' | 'Unpaid' | 'Overdue';

export interface Invoice {
  id: string;
  customerName: string;
  email: string;
  amount: number;
  dueDate: string;
  status: InvoiceStatus;
  category: string;
  dateCreated: string;
}

export interface ExpenseCategory {
  name: string;
  amount: number;
  color: string;
  percentage: number;
}

export interface RevenueDataPoint {
  label: string;
  revenue: number;
  prevRevenue: number;
  forecast: number;
}

export interface CalendarSchedule {
  day: number;
  dateStr: string;
  amount: number;
  customer: string;
  status: 'Paid' | 'Upcoming' | 'Overdue';
}

export interface AIMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  insightType?: 'summary' | 'risk' | 'anomaly' | 'forecast' | 'general';
}

export interface Company {
  id: string;
  name: string;
  domain: string;
  logoColor: string;
}

export interface Currency {
  code: string;
  symbol: string;
  rate: number; // rate against USD
}
