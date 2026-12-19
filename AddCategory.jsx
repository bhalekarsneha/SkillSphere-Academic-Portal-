import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const AddCategory = () => {
  const [category, setCategory] = useState()
  const [error, setError] = useState()
  const navigate = useNavigate()

  const handleSubmit = (e)  => {
  e.preventDefault()
  axios.post('http://localhost:3000/auth/addcategory',{category})
       .then(result => {
         if(result.data.Status){
          navigate('/dashboard/categoryy')
        } else {
          setError(result.data.Error)
        }

      })
       .catch(err =>console.log(err) )
  }



  return (
  <div className="Categ d-flex justify-content-center  align-items-start pt-5">
      <div className="p-3 rounded border w-25 LoginForm mt-5">

        <h2 className="text-center">ADD CATEGORY</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3" >
            <label><strong>Category</strong></label>
            <input type="text" className="form-control rounded-0" placeholder="Enter Category"
            onChange={(e) => setCategory(e.target.value)}/>
          </div>

          <button className="btn w-100 rounded-0 loginbtn" >
            Add Category
          </button>
        </form>
      </div>
    </div>
  )
}

export default AddCategory
