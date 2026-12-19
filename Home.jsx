import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Home = () => {

  const [adminTotal, setAdminTotal] = useState(0)
  const [studentTotal, setStudentTotal] = useState(0)
  const [feesTotal, setFeesTotal] = useState(0)

  useEffect(() => {
    adminCount();
    studentCount();
    feesCount();
  }, [])

  // ================= ADMIN COUNT =================
  const adminCount = () => {
    axios.get('http://localhost:3000/auth/admin_count')
      .then(result => {
        if (result.data.Status) {
          setAdminTotal(result.data.Result[0].admin);
        } else {
          alert(result.data.Error)
        }
      })
  }

  // ================= STUDENT COUNT =================
  const studentCount = () => {
    axios.get('http://localhost:3000/auth/employee_count')
      .then(result => {
        if (result.data.Status) {
          setStudentTotal(result.data.Result[0].student);
        } else {
          alert(result.data.Error)
        }
      })
  }

  // ================= FEES COUNT =================
  const feesCount = () => {
    axios.get('http://localhost:3000/auth/salary_count')
      .then(result => {
        if (result.data.Status) {
          setFeesTotal(result.data.Result[0].fees || 0);
        } else {
          alert(result.data.Error)
        }
      })
  }

  return (
    <div className="container-fluid mt-4">
      <div className="row g-4 justify-content-center Categ">

        {/* Admin Card */}
        <div className="col-md-3">
          <div className="dash-card admin-card">
            <h4>Admins</h4>
            <h2>{adminTotal}</h2>
          </div>
        </div>

        {/* Student Card */}
        <div className="col-md-3">
          <div className="dash-card employee-card">
            <h4>Total Students</h4>
            <h2>{studentTotal}</h2>
          </div>
        </div>

        {/* Fees Card */}
        <div className="col-md-3">
          <div className="dash-card salary-card">
            <h4>Total Fees </h4>
            <h2>₹ {feesTotal}</h2>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Home;