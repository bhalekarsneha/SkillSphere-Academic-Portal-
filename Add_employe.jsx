import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Add_employe = () => {

  const navigate = useNavigate()

  const [employee, setEmployee] = useState({
    name: '',
    email: '',
    mobile_no: '',
    address: '',
    department: '',
    course_name: '',
    fees: '',
    join_date: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()

    axios.post('http://localhost:3000/auth/add_employe', employee)
      .then(result => {
        if (result.data.Status) {
          navigate('/dashboard/employe')
        } else {
          alert(result.data.Error)
        }
      })
      .catch(err => console.log(err))
  }

  return (
    <div className="Categ d-flex justify-content-center align-items-start pt-5">
      <div className="p-3 rounded border w-45 LoginForm mt-5">

        <h2 className="text-center">ADD STUDENT</h2>

        <form onSubmit={handleSubmit}>

          {/* Name */}
          <div className="mb-3">
            <label><strong>Name</strong></label>
            <input
              type="text"
              className="form-control rounded-0"
              placeholder="Enter Name"
              onChange={(e) => setEmployee({ ...employee, name: e.target.value })}
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label><strong>Email</strong></label>
            <input
              type="email"
              className="form-control rounded-0"
              placeholder="Enter Email"
              onChange={(e) => setEmployee({ ...employee, email: e.target.value })}
            />
          </div>

          {/* Mobile Number */}
          <div className="mb-3">
            <label><strong>Mobile Number</strong></label>
            <input
              type="text"
              className="form-control rounded-0"
              placeholder="Enter Mobile Number"
              onChange={(e) => setEmployee({ ...employee, mobile_no: e.target.value })}
            />
          </div>

          {/* Address */}
          <div className="mb-3">
            <label><strong>Address</strong></label>
            <input
              type="text"
              className="form-control rounded-0"
              placeholder="Enter Address"
              onChange={(e) => setEmployee({ ...employee, address: e.target.value })}
            />
          </div>

          {/* Department */}
          <div className="mb-3">
            <label><strong>Department</strong></label>
            <input
              type="text"
              className="form-control rounded-0"
              placeholder="Enter Department"
              onChange={(e) => setEmployee({ ...employee, department: e.target.value })}
            />
          </div>

          {/* Course Name */}
          <div className="mb-3">
            <label><strong>Course Name</strong></label>
            <input
              type="text"
              className="form-control rounded-0"
              placeholder="Enter Course Name"
              onChange={(e) => setEmployee({ ...employee, course_name: e.target.value })}
            />
          </div>

          {/* Fees */}
          <div className="mb-3">
            <label><strong>Fees</strong></label>
            <input
              type="number"
              className="form-control rounded-0"
              placeholder="Enter Fees"
              onChange={(e) => setEmployee({ ...employee, fees: e.target.value })}
            />
          </div>

          {/* Join Date */}
          <div className="mb-3">
            <label><strong>Join Date</strong></label>
            <input
              type="date"
              className="form-control rounded-0"
              onChange={(e) => setEmployee({ ...employee, join_date: e.target.value })}
            />
          </div>

          <button className="btn w-100 rounded-0 loginbtn">
            Add Student
          </button>

        </form>

      </div>
    </div>
  )
}

export default Add_employe