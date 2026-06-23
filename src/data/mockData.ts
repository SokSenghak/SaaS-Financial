import { 
  Invoice, 
  ExpenseCategory, 
  RevenueDataPoint, 
  CalendarSchedule, 
  Company, 
  Currency 
} from '../types';

export const companies: Company[] = [
  { id: '1', name: 'Vercel Inc.', domain: 'vercel.com', logoColor: 'from-amber-400 to-orange-500' },
  { id: '2', name: 'Linear Corp', domain: 'linear.app', logoColor: 'from-indigo-500 to-purple-600' },
  { id: '3', name: 'Supabase S.A.', domain: 'supabase.com', logoColor: 'from-emerald-400 to-teal-500' },
  { id: '4', name: 'Stripe, LLC', domain: 'stripe.com', logoColor: 'from-blue-500 to-indigo-600' }
];

export const currencies: Currency[] = [
  { code: 'USD', symbol: '$', rate: 1.0 },
  { code: 'EUR', symbol: '€', rate: 0.92 },
  { code: 'GBP', symbol: '£', rate: 0.79 },
  { code: 'JPY', symbol: '¥', rate: 156.4 }
];

// 12 months for Yearly View
export const yearlyRevenueData: RevenueDataPoint[] = [
  { label: 'Jul', revenue: 18500, prevRevenue: 15400, forecast: 19000 },
  { label: 'Aug', revenue: 20200, prevRevenue: 16900, forecast: 21500 },
  { label: 'Sep', revenue: 28165, prevRevenue: 24280, forecast: 29000 },
  { label: 'Oct', revenue: 24300, prevRevenue: 22100, forecast: 26000 },
  { label: 'Nov', revenue: 22800, prevRevenue: 20400, forecast: 24500 },
  { label: 'Dec', revenue: 31200, prevRevenue: 27500, forecast: 33000 },
  { label: 'Jan', revenue: 19400, prevRevenue: 18100, forecast: 21000 },
  { label: 'Feb', revenue: 21500, prevRevenue: 19800, forecast: 23000 },
  { label: 'Mar', revenue: 23400, prevRevenue: 21000, forecast: 25000 },
  { label: 'Apr', revenue: 25900, prevRevenue: 22900, forecast: 27000 },
  { label: 'May', revenue: 27800, prevRevenue: 23800, forecast: 29500 },
  { label: 'Jun', revenue: 29800, prevRevenue: 25100, forecast: 31800 }
];

// Weeks for Monthly View
export const monthlyRevenueData: RevenueDataPoint[] = [
  { label: 'Wk 1', revenue: 6400, prevRevenue: 5200, forecast: 7000 },
  { label: 'Wk 2', revenue: 7800, prevRevenue: 6100, forecast: 8200 },
  { label: 'Wk 3', revenue: 8165, prevRevenue: 7300, forecast: 8500 },
  { label: 'Wk 4', revenue: 5800, prevRevenue: 5680, forecast: 6300 }
];

// Days for Weekly View
export const weeklyRevenueData: RevenueDataPoint[] = [
  { label: 'Mon', revenue: 1100, prevRevenue: 950, forecast: 1200 },
  { label: 'Tue', revenue: 1450, prevRevenue: 1200, forecast: 1500 },
  { label: 'Wed', revenue: 1820, prevRevenue: 1600, forecast: 1900 },
  { label: 'Thu', revenue: 1280, prevRevenue: 1350, forecast: 1400 },
  { label: 'Fri', revenue: 2100, prevRevenue: 1800, forecast: 2250 },
  { label: 'Sat', revenue: 750, prevRevenue: 620, forecast: 800 },
  { label: 'Sun', revenue: 665, prevRevenue: 760, forecast: 700 }
];

export const expenseCategories: ExpenseCategory[] = [
  { name: 'Operations', amount: 8450, color: '#4F8CFF', percentage: 30 },
  { name: 'Marketing', amount: 6760, color: '#22C55E', percentage: 24 },
  { name: 'Office Supplies', amount: 3940, color: '#F59E0B', percentage: 14 },
  { name: 'Rewards', amount: 4500, color: '#A855F7', percentage: 16 },
  { name: 'Internet & Tel', amount: 2815, color: '#06B6D4', percentage: 10 },
  { name: 'Other', amount: 1690, color: '#EC4899', percentage: 6 }
];

// payment schedules, custom calendar schedules for current month (June 2026 in metadata)
export const calendarPayments: CalendarSchedule[] = [
  { day: 2, dateStr: '2026-06-02', amount: 450, customer: 'Clerk Inc', status: 'Paid' },
  { day: 5, dateStr: '2026-06-05', amount: 1200, customer: 'Dub.co', status: 'Paid' },
  { day: 9, dateStr: '2026-06-09', amount: 130, customer: 'Leonard Kim', status: 'Paid' },
  { day: 11, dateStr: '2026-06-11', amount: 1434, customer: 'Stripe Payout', status: 'Paid' },
  { day: 14, dateStr: '2026-06-14', amount: 890, customer: 'Resend', status: 'Paid' },
  { day: 18, dateStr: '2026-06-18', amount: 2200, customer: 'Inngest', status: 'Paid' },
  { day: 24, dateStr: '2026-06-24', amount: 220, customer: 'John Smith', status: 'Upcoming' },
  { day: 26, dateStr: '2026-06-26', amount: 310, customer: 'Aura Ltd', status: 'Upcoming' },
  { day: 29, dateStr: '2026-06-29', amount: 2080, customer: 'Anna Spirid', status: 'Upcoming' }
];

export const initialInvoices: Invoice[] = [
  {
    id: 'INV-2026-001',
    customerName: 'Supabase Inc.',
    email: 'billing@supabase.com',
    amount: 14300,
    dueDate: '2026-07-15',
    status: 'Paid',
    category: 'Database Infrastructure',
    dateCreated: '2026-06-10'
  },
  {
    id: 'INV-2026-002',
    customerName: 'Anna Spirid',
    email: 'billing@annaspirid.design',
    amount: 2080,
    dueDate: '2026-07-09',
    status: 'Pending',
    category: 'UI/UX Consult',
    dateCreated: '2026-06-18'
  },
  {
    id: 'INV-2026-003',
    customerName: 'Leonard Kim',
    email: 'l.kim@innovate.co',
    amount: 130,
    dueDate: '2026-06-30',
    status: 'Unpaid',
    category: 'API Usage Overlay',
    dateCreated: '2026-05-30'
  },
  {
    id: 'INV-2026-004',
    customerName: 'John Smith',
    email: 'jsmith@cloudwork.sh',
    amount: 220,
    dueDate: '2026-07-08',
    status: 'Paid',
    category: 'Standard Support Pledge',
    dateCreated: '2026-06-24'
  },
  {
    id: 'INV-2026-005',
    customerName: 'Acme SaaS Corp',
    email: 'ap@acme-saas.com',
    amount: 8750,
    dueDate: '2026-06-12',
    status: 'Overdue',
    category: 'Annual Enterprise Plan',
    dateCreated: '2026-05-12'
  },
  {
    id: 'INV-2026-006',
    customerName: 'Raycast Technologies',
    email: 'finance@raycast.com',
    amount: 4500,
    dueDate: '2026-07-22',
    status: 'Pending',
    category: 'Custom API Middleware',
    dateCreated: '2026-06-15'
  }
];

export const defaultAIInsights = {
  summary: `Your financial activity this period remains highly stable. Revenue shows strong monthly growth driven primarily by new enterprise renewals. Operations and Marketing continue to be the primary drivers of investment. Total collections are on track with a steady 94% payment health rating.`,
  anomalies: `Operational costs increased by 14% on Wed due to an annual domain clearance fee. However, typical discretionary spending is down.`,
  risks: `One invoice from Acme SaaS Corp (INV-2026-005) is currently Overdue for $8,750, posing a minor cash flow risk if unsorted by end of month.`,
  trends: `Active credit card accounts show positive reward point yield, up 4.2% since May. Payout schedule remains regular on a bi-weekly cycle.`
};
