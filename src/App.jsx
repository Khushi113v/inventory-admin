import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage.jsx';
import DashboardLayout from './components/layouts/DashboardLayout.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import AdminCategories from './pages/AdminCategories.jsx';
import AdminCategoriesEdit from './pages/AdminCategoriesEdit.jsx';
import AdminParties from './pages/AdminParties.jsx';
import GatekeeperDashboard from './pages/GatekeeperDashboard.jsx';
import GatekeeperEntry from './pages/GatekeeperEntry.jsx';
import GatekeeperEntries from './pages/GatekeeperEntries.jsx';
import GatekeeperEditEntry from './pages/GatekeeperEditEntry';

// import EntriesListEdit from './pages/EntriesListEdit.jsx';

import GatekeeperHistory from './pages/GatekeeperHistory.jsx';
import VerifierDashboard from './pages/VerifierDashboard.jsx';
import VerifierEntry from './pages/VerifierEntry.jsx';
import VerifierEntries from './pages/VerifierEntries.jsx';
import VerifierEditEntry from './pages/VerifierEditEntry';
import VerifierHistory from './pages/VerifierHistory.jsx';
import AccountantDashboard from './pages/AccountantDashboard.jsx';
import AccountantEntry from './pages/AccountantEntry.jsx';
import AccountantBilling from './pages/AccountantBilling.jsx';
import BillView from './pages/BillView.jsx';
import BillEdit from './pages/BillEdit.jsx';
import AccountantProfile from './pages/AccountantProfile.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/admin/dashboard" element={
          <DashboardLayout>
            <AdminDashboard />
          </DashboardLayout>
        } />
        <Route path="/admin/categories" element={
          <DashboardLayout>
            <AdminCategories />
          </DashboardLayout>
        } />
        <Route path="/admin/parties" element={
          <DashboardLayout>
            <AdminParties />
          </DashboardLayout>
        } />
        <Route path="/admin/categories/edit" element={
          <DashboardLayout>
            <AdminCategoriesEdit />
          </DashboardLayout>
        } />

        <Route path="/gatekeeper" element={<Navigate to="/gatekeeper/dashboard" />} />

        <Route path="/gatekeeper/dashboard" element={
          // <DashboardLayout>
          <GatekeeperDashboard />
          // </DashboardLayout>
        } />

        <Route path="/gatekeeper/entry" element={
          // <DashboardLayout>
          <GatekeeperEntry />
          // </DashboardLayout>
        } />

        <Route path="/gatekeeper/entries" element={
          <GatekeeperEntries />
        } />

        <Route path="/gatekeeper/entries/edit" element={
          // <DashboardLayout>
          <GatekeeperEditEntry />
          // </DashboardLayout>
        } />

        <Route path="/gatekeeper/history" element={
          // <DashboardLayout>
          <GatekeeperHistory />
          // </DashboardLayout>
        } />

        <Route path="/verifier/dashboard" element={
          // <DashboardLayout>
          <VerifierDashboard />
          // </DashboardLayout>
        } />

        <Route path="/verifier/entries" element={
          <VerifierEntries />
        } />

        <Route path="/verifier/entries/edit" element={
          // <DashboardLayout>
          <VerifierEditEntry />
          // </DashboardLayout>
        } />

        <Route path="/verifier/entry" element={
          // <DashboardLayout>
          <VerifierEntry />
          // </DashboardLayout>
        } />

        <Route path="/verifier/history" element={
          // <DashboardLayout>
          <VerifierHistory />
          // </DashboardLayout>
        } />


        <Route path="/verifier" element={<Navigate to="/verifier/dashboard" />} />

        <Route path="/accountant/dashboard" element={
          <DashboardLayout>
            <AccountantDashboard />
          </DashboardLayout>
        } />

        <Route path="/accountant/entry" element={
          <DashboardLayout>
            <AccountantEntry />
          </DashboardLayout>
        } />

        <Route path="/accountant/billing" element={
          <DashboardLayout>
            <AccountantBilling />
          </DashboardLayout>
        } />

        <Route path="/accountant/bill-view" element={
          <DashboardLayout>
            <BillView />
          </DashboardLayout>
        } />

        <Route path="/accountant/profile" element={
          <DashboardLayout>
            <AccountantProfile />
          </DashboardLayout>
        } />

        <Route path="/accountant/bill-edit" element={
          <DashboardLayout>
            <BillEdit />
          </DashboardLayout>
        } />

        <Route path="/accountant" element={<Navigate to="/accountant/dashboard" />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;