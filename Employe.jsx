import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

const Employe = () => {

  const [employe, setEmploye] = useState([])

  useEffect(() => {
    axios.get('http://localhost:3000/auth/employe')
      .then(result => {
        if (result.data.Status) {
          setEmploye(result.data.Result)
        } else {
          alert(result.data.Error)
        }
      })
      .catch(err => console.log(err))
  }, [])

  const handleDelete = (id) => {
    axios
      .delete(`http://localhost:3000/auth/delete_employe/${id}`)
      .then(result => {
        if (result.data.Status) {
          setEmploye(prev =>
            prev.filter(emp => emp.id !== id)
          )
        } else {
          alert(result.data.Error)
        }
      })
      .catch(err => console.log(err))
  }

  return (
    <div className='px-5 Categ'>
      <div className='d-flex justify-content-center'>
        <h3>Student List</h3>
      </div>

      <Link to="/dashboard/add_employe" className='btn btn-primary'>
        Add Student
      </Link>

      <div className="mt-4 table-responsive">
        <table className="table table-dark table-hover align-middle custom-table">
          
          <thead>
            <tr className="table-info">
              <th>Sr.No</th>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Department</th>
              <th>Course</th>
              <th>Fees</th>
              <th>Join Date</th>
              <th className="text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {
              employe.map((e, index) =>(
                <tr key={e.id}>
                  <td>{index + 1}</td>
                  <td className="fw-semibold">{e.name}</td>
                  <td>{e.email}</td>
                  <td>{e.mobile_no}</td>
                  <td>{e.department}</td>
                  <td>{e.course_name}</td>
                  <td>{e.fees}</td>
                  <td>
  {new Date(e.join_date).toLocaleDateString('en-GB')}
</td>
                 

                  <td className="text-center">
                    <Link 
                      to={`/dashboard/edit_employee/${e.id}`} 
                      className="btn btn-secondary btn-sm me-2 px-3"
                    >
                      Edit
                    </Link>

                    <button 
                      className="btn btn-light btn-sm px-3"
                      onClick={() => handleDelete(e.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            }
          </tbody>

        </table>
      </div>
    </div>
  )
}

export default Employe