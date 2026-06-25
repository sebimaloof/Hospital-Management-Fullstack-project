import { BrowserRouter, Routes, Route, Navigate, } from 'react-router-dom';
import Layout from './Components/Layoutpages/Layout';
import Hospital from './Components/RightPages/Hospital';
import Pharmacy from './Components/RightPages/Pharmacy';
import Department from './Components/RightPages/RightContents/Department';
import Doctors from './Components/RightPages/RightContents/Doctors';
import Patiants from './Components/RightPages/RightContents/Patiants';
import Medicine from './Components/RightPages/RightContents/Medicine';
import Stock from './Components/RightPages/RightContents/Stock';
import Departmentform from './Components/RightPages/RightContents/Departmentform';
import AddDoctors from './Components/RightPages/RightContents/AddDoctors';
import AddPatient from './Components/RightPages/RightContents/AddPatient';
import Prescription from './Components/RightPages/RightContents/Prescription';
import AddAppoinment from './Components/RightPages/RightContents/AddAppoinment';
import Sale from './Components/RightPages/RightContents/Sale';
import Login from './Components/RightPages/RightContents/Login';
import Signup from './Components/RightPages/RightContents/Signup';
import RoleRedirect from "./Components/RoleRedirect";


import { isLoggedIn } from "./auth"; // import helper
import ProtectedRoute from './Components/RightPages/RightContents/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login / Signup */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        {/* Main App */}
        <Route path="/" element={isLoggedIn() ? <Layout /> : <Navigate to="/login" />}>
          <Route index element={<RoleRedirect />} />

          {/* Hospital routes */}
          <Route path="hospital" element={<ProtectedRoute allowedRoles={['doctor', 'admin']}><Hospital /></ProtectedRoute>}>
            <Route index element={<Department />} />
            <Route path="department" element={<Department />} />
            <Route path="departmentform" element={<Departmentform />} />
            <Route path="doctorslist" element={<Doctors />} />
            <Route path="adddoctors" element={<AddDoctors />} />

            <Route path="patiant" element={<ProtectedRoute allowedRoles={['doctor', 'admin']}><Patiants /></ProtectedRoute>} />
            <Route path="patiant/addpatient" element={<AddPatient />} />
            <Route path="patiant/Prescription/:id" element={<Prescription />} />
            <Route path="addappoinment" element={<AddAppoinment />} />
          </Route>

          {/* Pharmacy routes */}
          <Route path="pharmacy" element={<ProtectedRoute allowedRoles={['pharmacy', 'admin']}><Pharmacy /></ProtectedRoute>}>
            <Route index element={<Medicine />} />
            <Route path="medicine" element={<Medicine />} />
            <Route path="stock" element={<Stock />} />
            <Route path="sale" element={<Sale />} />
          </Route>

        </Route>
      </Routes>
    </BrowserRouter>
  );
}
export default App;
