import React from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import "bootstrap-icons/font/bootstrap-icons.css";
import axios from 'axios';

const Dashboard = () => {

  const navigate = useNavigate()
  axios.defaults.withCredentials = true

  const handleLogout = () => {
    axios.get('http://localhost:3000/auth/logout')
      .then(result => {
        if (result.data.Status) {
          navigate('/adminlogin')
        }
      })
  }

  return (
    <div className='container-fluid'>
      <div className='row flex-nowrap'>

        {/* Sidebar */}
        <div className='col-auto col-md-3 col-xl-2 px-sm-2 px-0 bg-dark'>
          <div className='d-flex flex-column align-items-center align-items-sm-start px-3 pt-2 text-white min-vh-100'>

            <h4 className="text-white mt-3">SkillSphere</h4>

            <ul
              className="nav nav-pills flex-column mb-auto w-100"
              id="menu"
            >

              {/* Dashboard */}
              <li className="w-100">
                <Link
                  to="/dashboard"
                  className="nav-link text-white px-0 align-middle"
                >
                  <i className="fs-4 bi-speedometer2 ms-2"></i>
                  <span className="ms-2 d-none d-sm-inline">
                    Dashboard
                  </span>
                </Link>
              </li>

              {/* Students */}
              <li className="w-100">
                <Link
                  to="/dashboard/employe"
                  className="nav-link px-0 align-middle text-white"
                >
                  <i className="fs-4 bi-people ms-2"></i>
                  <span className="ms-2 d-none d-sm-inline">
                    Manage Students
                  </span>
                </Link>
              </li>

              {/* Logout */}
              <li className="w-100" onClick={handleLogout}>
                <Link className="nav-link px-0 align-middle text-white">
                  <i className="fs-4 bi-power ms-2"></i>
                  <span className="ms-2 d-none d-sm-inline">
                    Logout
                  </span>
                </Link>
              </li>

            </ul>
          </div>
        </div>

        {/* Main Content */}
        <div className='col p-0 m-0 bgdash'>

          {/* Navbar */}
          <div className='p-2 d-flex justify-content-center shadow nv'>
            <p className="fw-bold fs-2">
              SkillSphere Academic Portal
            </p>
          </div>

          <Outlet />
        </div>

      </div>
    </div>
  )
}

export default Dashboard