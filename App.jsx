
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Home from './components/Home';
import Employe from './components/Employe';
import Profile from './components/Profile';
import Categoryy from './components/Categoryy';
import AddCategory from './components/AddCategory';
import Add_employe from './components/Add_employe';
import EditEmployee from './components/EditEmployee';
import Start from './components/start';
import EmployeeLogin from './components/EmployeeLogin';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Start />} />
        <Route path="/employee_login" element={<EmployeeLogin />} />
        <Route path="/start" element={<Start />} />
        <Route path="/adminlogin" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<Home />} />
          <Route path="categoryy" element={<Categoryy />} />
          <Route path="employe" element={<Employe />} />
          <Route path="profile" element={<Profile />} />
          <Route path="add_category" element={<AddCategory />} />
          <Route path="add_employe" element={<Add_employe />} />
          <Route path="edit_employee/:id" element={<EditEmployee />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
