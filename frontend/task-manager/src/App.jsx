import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route
}
  from 'react-router-dom';
import Dashboard from './pages/Admin/dashboard';
import Login from './pages/Auth/Login';
import SignUp from './pages/Auth/SignUp';
import ManageTasks from './pages/Admin/managetasks';
import ManageUsers from './pages/Admin/manageusers';
import CreateTask from './pages/Admin/createtask';
import AdminLayout from './components/Layouts/AdminLayout';

import UserDashboard from './pages/User/userdashboard';
import MyTask from './pages/User/mytask';
import UserCreateTask from './pages/User/createTask';
import ViewTaskDetails from './pages/User/viewtaskdetails';
import UserLayout from './components/Layouts/UserLayout';

import PrivateRoute from './routes/PrivateRoute';
const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signUp" element={<SignUp />} />

          {/* Admin Routes */}
          <Route element={<PrivateRoute allowedRoles={['admin']} />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="tasks" element={<ManageTasks />} />
              <Route path="team-members" element={<ManageUsers />} />
              <Route path="createtask" element={<CreateTask />} />
            </Route>
          </Route>

          {/* User Routes */}
          <Route element={<PrivateRoute allowedRoles={['member']} />}>
            <Route path="/user" element={<UserLayout />}>
              <Route path="dashboard" element={<UserDashboard />} />
              <Route path="mytasks" element={<MyTask />} />
              <Route path="manage-tasks" element={<ManageTasks />} />
              <Route path="create-task" element={<UserCreateTask />} />
              <Route path="team-members" element={<ManageUsers />} />
              <Route path="task-details/:id" element={<ViewTaskDetails />} />
            </Route>
          </Route>
        </Routes>
      </Router>
    </div>
  );
};

export default App