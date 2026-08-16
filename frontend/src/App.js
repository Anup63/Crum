  import React from 'react';
  import { BrowserRouter, Routes, Route } from 'react-router-dom';

  import Login from './Pages/Login';
  import ReadUsers from './Pages/ReadUsers';
  import CreateUser from './Pages/CreateUser';
  import UpdateUser from './Pages/UpdateUser';
  import AssignTask from "./Pages/AssignTask";
  import ManagerDashboard from "./Pages/ManagerDashboard";
  import UserDashboard from "./Pages/UserDashboard";
  import MyTasks from "./Pages/MyTasks";
  import UpdateTaskStatus from "./Pages/UpdateTaskStatus";
  import ReviewTask from "./Pages/ReviewTask";
  import CompletedTasks from "./Pages/CompletedTasks";
  import EmployeeStatistics from "./Pages/EmployeeStatistics";
  import UploadTaskExcel from "./Pages/UploadTaskExcel";
  import ChangePassword from "./Pages/ChangePassword";
  import ForgotPassword from "./Pages/ForgotPassword";
import ResetPassword from "./Pages/ResetPassword";

  import PrivateRoute from './components/PrivateRoute';

  function App() {
    return (
      <BrowserRouter>
        <Routes>

          {/* Public Route */}
          <Route path="/" element={<Login />} />

          {/* Protected Routes */}
          <Route
            path="/users"
            element={
              <PrivateRoute>
                <ReadUsers />
              </PrivateRoute>
            }
          />

          <Route
            path="/create"
            element={
              <PrivateRoute>
                <CreateUser />
              </PrivateRoute>
            }
          />

          <Route
            path="/update"
            element={
              <PrivateRoute>
                <UpdateUser />
              </PrivateRoute>
            }
          />
          <Route path="/assignTask" element={<AssignTask />} />
          <Route
  path="/manager"
  element={
  <PrivateRoute>
  <ManagerDashboard/>
  </PrivateRoute>
  }
  />

  <Route
  path="/user"
  element={
  <PrivateRoute>
  <UserDashboard/>
  </PrivateRoute>
  }
  />
  <Route
  path="/myTasks"
  element={
  <PrivateRoute>
  <MyTasks/>
  </PrivateRoute>
  }
  />
  <Route
      path="/updateTaskStatus"
      element={
          <PrivateRoute>
              <UpdateTaskStatus />
          </PrivateRoute>
      }
  />

  <Route
      path="/reviewTask"
      element={
          <PrivateRoute>
              <ReviewTask />
          </PrivateRoute>
      }
  />
  <Route
      path="/completedTasks"
      element={
          <PrivateRoute>
              <CompletedTasks />
          </PrivateRoute>
      }
  />
  <Route
      path="/employeeStatistics"
      element={<EmployeeStatistics />}
  />
 <Route
    path="/change-password"
    element={<ChangePassword />}
/>
<Route
path="/forgot-password"
element={<ForgotPassword/>}
/>

<Route
path="/reset-password"
element={<ResetPassword/>}
/>
  <Route path="/uploadTaskExcel" element={<UploadTaskExcel />} />
        </Routes>
      </BrowserRouter>
    );
  }

  export default App;