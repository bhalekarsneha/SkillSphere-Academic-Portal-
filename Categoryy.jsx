import axios from 'axios'
import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const Categoryy = () => {
      const [category, setCategory] =useState([])
      
      useEffect(() =>{
        axios.get('http://localhost:3000/auth/categoryy')
        .then(result =>{
          if(result.data.Status){
              setCategory(result.data.Result);
          }else{
            alert(result.data.Error)
          }

        }) .catch(err => console.log(err))
      },[])
   
  return (
    <div className='px-5  Categ'>
       <div className='d-flex justify-content-center '>
            <h3> Category list </h3>
       </div>

       <Link to="/dashboard/add_category" className='btn btn-primary'> Add Category  </Link>

       <div className ="mt-4 table-responsive">
        <table  className="table table-dark table-hover align-middle custom-table">
          <thead>
            <tr class="table-info">
              <th>Name</th>
            </tr>
          </thead>
          <tbody>
            {
              category.map(c =>(
                <tr key={c.id}>
                  <td>{c.name}</td>
                </tr>
              ))
            }
            
          </tbody>
        </table>
       </div >
    </div>
  )
}

export default Categoryy
