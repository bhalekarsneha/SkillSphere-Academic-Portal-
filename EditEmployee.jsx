import { useParams } from 'react-router-dom'
import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const EditEmployee = () => {

  const { id } = useParams()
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

  // ================= GET STUDENT DATA =================
  useEffect(() => {
    axios.get('http://localhost:3000/auth/employe/' + id)
      .then(result => {
        const data = result.data.Result[0]

        setEmployee({
          name: data.name,
          email: data.email,
          mobile_no: data.mobile_no,
          address: data.address,
          department: data.department,
          course_name: data.course_name,
          fees: data.fees,
          join_date: data.join_date?.split('T')[0] // fix date format
        })
      })
      .catch(err => console.log(err))
  }, [id])

  // ================= UPDATE =================
  const handleSubmit = (e) => {
    e.preventDefault()

    axios.put('http://localhost:3000/auth/edit_employee/' + id, employee)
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

        <h2 className="text-center">EDIT STUDENT</h2>

        <form onSubmit={handleSubmit}>

          {/* Name */}
          <div className="mb-3">
            <label><strong>Name</strong></label>
            <input
              type="text"
              className="form-control rounded-0"
              value={employee.name}
              onChange={(e) => setEmployee({ ...employee, name: e.target.value })}
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label><strong>Email</strong></label>
            <input
              type="email"
              className="form-control rounded-0"
              value={employee.email}
              onChange={(e) => setEmployee({ ...employee, email: e.target.value })}
            />
          </div>

          {/* Mobile */}
          <div className="mb-3">
            <label><strong>Mobile Number</strong></label>
            <input
              type="text"
              className="form-control rounded-0"
              value={employee.mobile_no}
              onChange={(e) => setEmployee({ ...employee, mobile_no: e.target.value })}
            />
          </div>

          {/* Address */}
          <div className="mb-3">
            <label><strong>Address</strong></label>
            <input
              type="text"
              className="form-control rounded-0"
              value={employee.address}
              onChange={(e) => setEmployee({ ...employee, address: e.target.value })}
            />
          </div>

          {/* Department */}
          <div className="mb-3">
            <label><strong>Department</strong></label>
            <input
              type="text"
              className="form-control rounded-0"
              value={employee.department}
              onChange={(e) => setEmployee({ ...employee, department: e.target.value })}
            />
          </div>

          {/* Course */}
          <div className="mb-3">
            <label><strong>Course Name</strong></label>
            <input
              type="text"
              className="form-control rounded-0"
              value={employee.course_name}
              onChange={(e) => setEmployee({ ...employee, course_name: e.target.value })}
            />
          </div>

          {/* Fees */}
          <div className="mb-3">
            <label><strong>Fees</strong></label>
            <input
              type="number"
              className="form-control rounded-0"
              value={employee.fees}
              onChange={(e) => setEmployee({ ...employee, fees: e.target.value })}
            />
          </div>

          {/* Join Date */}
          <div className="mb-3">
            <label><strong>Join Date</strong></label>
            <input
              type="date"
              className="form-control rounded-0"
              value={employee.join_date}
              onChange={(e) => setEmployee({ ...employee, join_date: e.target.value })}
            />
          </div>

          <button className="btn w-100 rounded-0 loginbtn">
            Update Student
          </button>

        </form>

      </div>
    </div>
  )
}

export default EditEmployee