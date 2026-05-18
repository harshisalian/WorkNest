import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route
}
  from 'react-router-dom';
import dashboard from './pages/Admin/dashboard';
import Login from './pages/Auth/Login';
import SignUp from './pages/Auth/SignUp';
import managetasks from './pages/Admin/managetasks';
import createtask from './pages/Admin/createtask';

import userdashboard from './pages/User/userdashboard';
import mytask from './pages/User/mytask';
import viewtaskdetails from './pages/User/viewtaskdetails';

import PrivateRoute from './routes/PrivateRoute'
const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signUp" element={<SignUp />} />

          {/* Admin Routes */}
          <Route element={<PrivateRoute allowedRoles={['admin']} />}>
            <Route path="/admin/dashboard" element={<dashboard />} />
            <Route path="/admin/tasks" element={<managetasks />} />
            <Route path="/admin/users" element={<manageusers />} />
            <Route path="/admin/createtask" element={<createtask />} />
          </Route>

          {/* User Routes */}
          <Route element={<PrivateRoute allowedRoles={['admin']} />}>
            <Route path="/user/dashboard" element={<dashboard />} />
            <Route path="/user/mytasks" element={<mytasks />} />
            <Route path="/user/task-details/:id" element={<viewtaskdetails />} />
          </Route>
        </Routes>
      </Router>
    </div>
  );
};

export default App