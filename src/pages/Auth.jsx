import React, { useState } from 'react'
import LoginImage from '../assets/logo.png'
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { Link, useNavigate } from 'react-router-dom';
import { loginAPI, registerAPI } from '../services/allAPI';
import { Spinner } from 'react-bootstrap';


const Auth = ({ insideRegister }) => {


  const navigate = useNavigate()
  const [isLogin, setIsLogin] = useState(false)

  const [inputData, setInputData] = useState({
    username: "", email: "", password: ""
  })
  console.log(inputData);

  const handleRegisterButton = async (e) => {
    e.preventDefault();
    console.log('inside register button');
    if (inputData.username && inputData.email && inputData.password) {
      try {
        const result = await registerAPI(inputData)
        console.log(result);
        if (result.status == 200) {
          alert(`Welcome ${result.data.username} Please login to explore our Website`)
          setInputData({ username: "", email: "", password: "" })
          navigate('/login')
        } else {
          if (result.response.status == 406) {
            alert(result.response.data)
            setInputData({ username: "", email: "", password: "" })
            navigate('/login')
          }
        }
      } catch (err) {
        console.log(err);
      }
    } else {
      alert('PLease Fill the form')
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault()
    if (inputData.email && inputData.password) {
      try {
        const result = await loginAPI(inputData)
        if (result.status == 200) {
          sessionStorage.setItem("user", JSON.stringify(result.data.user))
          sessionStorage.setItem("token", result.data.token)
          //setIsAuthorized(true)
          setIsLogin(true)

          setTimeout(() => {
            setInputData({ username: "", email: "", password: "" })
            navigate('/display')
            setIsLogin(false)
          }, 2500);
        } else {
          if (result.response.status == 404) {
            alert(result.response.data)
            setInputData({ username: "", email: "", password: "" })
          }
        }
      } catch (err) {
        console.log(err);
      }
    } else {
      alert("Please fill the form completly")
    }
  }



  return (
    <div style={{ minHeight: '100vh', width: '100%' }} className='d-flex justify-content-center align-items-center'>
      <div className='container w-75'>
        <div className='card shadow p-2'>
          <div className='row align-items-center'>
            <div className='col-lg-6'>
              <img className='img-fluid' src={LoginImage} alt="" />
            </div>
            <div className='col-lg-6'>
              <h1 className='mt-2'><i className=''></i> Todo <span style={{ color: '#FF5F15' }}>App</span></h1>
              <h5 className='mt-2'>Sign {insideRegister ? 'up' : 'in'} to your Account</h5>
              <Form>
                {
                  insideRegister &&
                  <FloatingLabel controlId="floatingInputName" label="Username" className='mb-3'>
                    <Form.Control value={inputData.username} onChange={(e) => setInputData({ ...inputData, username: e.target.value })} type="text" placeholder="Username" />
                  </FloatingLabel>
                }
                <FloatingLabel controlId="floatingInput" label="Email address" className='mb-3'>
                  <Form.Control value={inputData.email} onChange={(e) => setInputData({ ...inputData, email: e.target.value })} type="Email" placeholder="name@example.com" />
                </FloatingLabel>
                <FloatingLabel controlId="floatingInput" label="Password" className='mb-3'>
                  <Form.Control value={inputData.password} onChange={(e) => setInputData({ ...inputData, password: e.target.value })} type="password" placeholder="Password" />
                </FloatingLabel>
                {
                  insideRegister ?
                    <div className='mt-3'>
                      <button onClick={handleRegisterButton} className='btn' style={{
                        backgroundColor: "#FFAA33",

                        padding: '10px', borderRadius: '10px', color: 'black', fontWeight: '700'
                      }}>Register</button>
                      <p>Already A user? Please click here to <Link to={'/login'}>Login</Link></p>
                    </div>
                    :
                    <div className='mt-3'>
                      <button onClick={handleLogin} className='btn' style={{
                        backgroundColor: "#FFAA33",

                        padding: '10px', borderRadius: '10px', color: 'black', fontWeight: '700'
                      }}>Login
                        {
                          isLogin && <Spinner animation="border" variant="light" />
                        }
                      </button>
                      <p>New user? Please click here to <Link to={'/register'}>register</Link></p>
                    </div>
                }
              </Form>
            </div>

          </div>

        </div>

      </div>
    </div>
  )
}

export default Auth