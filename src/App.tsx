import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute, GuestRoute } from '@/components/ProtectedRoute';

import Landing from '@/pages/auth/Landing';
import Login from '@/pages/auth/Login';
import Register from '@/pages/auth/Register';

import SuperAdminDashboard from '@/pages/super-admin/Dashboard';
import SuperAdminUsers from '@/pages/super-admin/Users';
import SuperAdminBranches from '@/pages/super-admin/Branches';
import SuperAdminSettings from '@/pages/super-admin/Settings';
import SuperAdminReports from '@/pages/super-admin/Reports';
import SuperAdminBackup from '@/pages/super-admin/Backup';
import SuperAdminProfile from '@/pages/super-admin/Profile';

import ManagerDashboard from '@/pages/cooperative-manager/Dashboard';
import ManagerApplications from '@/pages/cooperative-manager/Applications';
import ManagerLoansSavings from '@/pages/cooperative-manager/LoansSavings';
import ManagerTransactions from '@/pages/cooperative-manager/Transactions';
import ManagerActivities from '@/pages/cooperative-manager/Activities';
import ManagerReports from '@/pages/cooperative-manager/Reports';
import ManagerProfile from '@/pages/cooperative-manager/Profile';

import MembershipDashboard from '@/pages/membership-officer/Dashboard';
import MembershipRegisterMember from '@/pages/membership-officer/RegisterMember';
import MembershipMembers from '@/pages/membership-officer/Members';
import MembershipApplications from '@/pages/membership-officer/Applications';
import MembershipReports from '@/pages/membership-officer/Reports';
import MembershipProfile from '@/pages/membership-officer/Profile';

import LoanOfficerDashboard from '@/pages/loan-officer/Dashboard';
import LoanOfficerApplications from '@/pages/loan-officer/Applications';
import LoanOfficerRepayments from '@/pages/loan-officer/Repayments';
import LoanOfficerBalances from '@/pages/loan-officer/Balances';
import LoanOfficerReports from '@/pages/loan-officer/Reports';
import LoanOfficerProfile from '@/pages/loan-officer/Profile';

import CashierDashboard from '@/pages/cashier/Dashboard';
import CashierPayments from '@/pages/cashier/Payments';
import CashierDeposits from '@/pages/cashier/Deposits';
import CashierWithdrawals from '@/pages/cashier/Withdrawals';
import CashierReceipts from '@/pages/cashier/Receipts';
import CashierCollections from '@/pages/cashier/Collections';
import CashierReports from '@/pages/cashier/Reports';
import CashierProfile from '@/pages/cashier/Profile';

import AccountantDashboard from '@/pages/accountant/Dashboard';
import AccountantFinances from '@/pages/accountant/Finances';
import AccountantStatements from '@/pages/accountant/Statements';
import AccountantIncomeExpenses from '@/pages/accountant/IncomeExpenses';
import AccountantBudgets from '@/pages/accountant/Budgets';
import AccountantReports from '@/pages/accountant/Reports';
import AccountantProfile from '@/pages/accountant/Profile';

import AuditorDashboard from '@/pages/auditor/Dashboard';
import AuditorAuditRecords from '@/pages/auditor/AuditRecords';
import AuditorTransactions from '@/pages/auditor/Transactions';
import AuditorCompliance from '@/pages/auditor/Compliance';
import AuditorLogs from '@/pages/auditor/Logs';
import AuditorProfile from '@/pages/auditor/Profile';

import MemberDashboard from '@/pages/member/Dashboard';
import MemberProfile from '@/pages/member/Profile';
import MemberApplyLoan from '@/pages/member/ApplyLoan';
import MemberSavings from '@/pages/member/Savings';
import MemberShareCapital from '@/pages/member/ShareCapital';
import MemberTransactions from '@/pages/member/Transactions';
import MemberAnnouncements from '@/pages/member/Announcements';
import MemberStatements from '@/pages/member/Statements';

function guard(role: Parameters<typeof ProtectedRoute>[0]['roles'][number], element: React.ReactNode) {
  return <ProtectedRoute roles={[role]}>{element}</ProtectedRoute>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<GuestRoute><Landing /></GuestRoute>} />
      <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
      <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />

      <Route path="/super-admin/dashboard" element={guard('super_admin', <SuperAdminDashboard />)} />
      <Route path="/super-admin/profile" element={guard('super_admin', <SuperAdminProfile />)} />
      <Route path="/super-admin/users" element={guard('super_admin', <SuperAdminUsers />)} />
      <Route path="/super-admin/branches" element={guard('super_admin', <SuperAdminBranches />)} />
      <Route path="/super-admin/settings" element={guard('super_admin', <SuperAdminSettings />)} />
      <Route path="/super-admin/reports" element={guard('super_admin', <SuperAdminReports />)} />
      <Route path="/super-admin/backup" element={guard('super_admin', <SuperAdminBackup />)} />

      <Route path="/cooperative-manager/dashboard" element={guard('cooperative_manager', <ManagerDashboard />)} />
      <Route path="/cooperative-manager/profile" element={guard('cooperative_manager', <ManagerProfile />)} />
      <Route path="/cooperative-manager/applications" element={guard('cooperative_manager', <ManagerApplications />)} />
      <Route path="/cooperative-manager/loans-savings" element={guard('cooperative_manager', <ManagerLoansSavings />)} />
      <Route path="/cooperative-manager/transactions" element={guard('cooperative_manager', <ManagerTransactions />)} />
      <Route path="/cooperative-manager/activities" element={guard('cooperative_manager', <ManagerActivities />)} />
      <Route path="/cooperative-manager/reports" element={guard('cooperative_manager', <ManagerReports />)} />

      <Route path="/membership-officer/dashboard" element={guard('membership_officer', <MembershipDashboard />)} />
      <Route path="/membership-officer/profile" element={guard('membership_officer', <MembershipProfile />)} />
      <Route path="/membership-officer/register-member" element={guard('membership_officer', <MembershipRegisterMember />)} />
      <Route path="/membership-officer/members" element={guard('membership_officer', <MembershipMembers />)} />
      <Route path="/membership-officer/applications" element={guard('membership_officer', <MembershipApplications />)} />
      <Route path="/membership-officer/reports" element={guard('membership_officer', <MembershipReports />)} />

      <Route path="/loan-officer/dashboard" element={guard('loan_officer', <LoanOfficerDashboard />)} />
      <Route path="/loan-officer/profile" element={guard('loan_officer', <LoanOfficerProfile />)} />
      <Route path="/loan-officer/applications" element={guard('loan_officer', <LoanOfficerApplications />)} />
      <Route path="/loan-officer/repayments" element={guard('loan_officer', <LoanOfficerRepayments />)} />
      <Route path="/loan-officer/balances" element={guard('loan_officer', <LoanOfficerBalances />)} />
      <Route path="/loan-officer/reports" element={guard('loan_officer', <LoanOfficerReports />)} />

      <Route path="/cashier/dashboard" element={guard('cashier', <CashierDashboard />)} />
      <Route path="/cashier/profile" element={guard('cashier', <CashierProfile />)} />
      <Route path="/cashier/payments" element={guard('cashier', <CashierPayments />)} />
      <Route path="/cashier/deposits" element={guard('cashier', <CashierDeposits />)} />
      <Route path="/cashier/withdrawals" element={guard('cashier', <CashierWithdrawals />)} />
      <Route path="/cashier/receipts" element={guard('cashier', <CashierReceipts />)} />
      <Route path="/cashier/collections" element={guard('cashier', <CashierCollections />)} />
      <Route path="/cashier/reports" element={guard('cashier', <CashierReports />)} />

      <Route path="/accountant/dashboard" element={guard('accountant', <AccountantDashboard />)} />
      <Route path="/accountant/profile" element={guard('accountant', <AccountantProfile />)} />
      <Route path="/accountant/finances" element={guard('accountant', <AccountantFinances />)} />
      <Route path="/accountant/statements" element={guard('accountant', <AccountantStatements />)} />
      <Route path="/accountant/income-expenses" element={guard('accountant', <AccountantIncomeExpenses />)} />
      <Route path="/accountant/budgets" element={guard('accountant', <AccountantBudgets />)} />
      <Route path="/accountant/reports" element={guard('accountant', <AccountantReports />)} />

      <Route path="/auditor/dashboard" element={guard('auditor', <AuditorDashboard />)} />
      <Route path="/auditor/profile" element={guard('auditor', <AuditorProfile />)} />
      <Route path="/auditor/audit-records" element={guard('auditor', <AuditorAuditRecords />)} />
      <Route path="/auditor/transactions" element={guard('auditor', <AuditorTransactions />)} />
      <Route path="/auditor/compliance" element={guard('auditor', <AuditorCompliance />)} />
      <Route path="/auditor/logs" element={guard('auditor', <AuditorLogs />)} />

      <Route path="/member/dashboard" element={guard('member', <MemberDashboard />)} />
      <Route path="/member/profile" element={guard('member', <MemberProfile />)} />
      <Route path="/member/apply-loan" element={guard('member', <MemberApplyLoan />)} />
      <Route path="/member/savings" element={guard('member', <MemberSavings />)} />
      <Route path="/member/share-capital" element={guard('member', <MemberShareCapital />)} />
      <Route path="/member/transactions" element={guard('member', <MemberTransactions />)} />
      <Route path="/member/announcements" element={guard('member', <MemberAnnouncements />)} />
      <Route path="/member/statements" element={guard('member', <MemberStatements />)} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
