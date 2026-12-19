import { useState } from 'react';
import './style.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
        const [values, setValues] = useState({
          email : '',
          password:''
        })

        const [error, setError]= useState(null)

        const navigate = useNavigate()
        axios.defaults.withCredentials = true;



const handleSubmit =(event) => {
  event.preventDefault()
  axios.post('http://localhost:3000/auth/adminlogin',values)
  .then(result => {
    if(result.data.loginStatus){
       navigate('/dashboard')
    } else{
      setError(result.data.Error)
    }
    

  })
  .catch(err => console.log(err))
}




  return (
    <div className="d-flex justify-content-center align-items-center vh-100 LoginPage">
      <div className="p-3 rounded border w-25 LoginForm">

        <div className='text-danger'>
           {error && error}

        </div>

        <h2 className="text-center">LOGIN</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label><strong>Email</strong></label>
            <input type="email" className="form-control rounded-0" placeholder="Enter email"
            onChange={(e) => setValues({...values, email : e.target.value})}/>
          </div>

          <div className="mb-3">
            <label><strong>Password</strong></label>
            <input type="password" className="form-control rounded-0" placeholder="Enter password"
             onChange={(e) => setValues({...values, password : e.target.value})}/>
          </div>

          <button className="btn w-100 rounded-0 loginbtn">
            LOGIN
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;





