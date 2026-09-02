import axios from 'axios';
import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

function Login() {

  const navigate = useNavigate();

  const { register, handleSubmit } = useForm();

  function onLogin(data) {

    alert('Logging In...');

    axios
      .get(
        `http://localhost:9294/user/loginUser/${data.username}/${data.password}`
      )
      .then((res) => {

        console.log("LOGIN RESPONSE:", res.data);

        // Save logged-in user
        localStorage.setItem(
          'user',
          JSON.stringify(res.data)
        );

        // TEST: check what was saved
        console.log(
          "USER SAVED IN LOCAL STORAGE:",
          localStorage.getItem('user')
        );

        console.log(
          "USER ID:",
          res.data.userId
        );

        navigate('/dashboard');

      })
      .catch((error) => {

        console.log("LOGIN ERROR:", error);

        if (error.response) {
          console.log("STATUS:", error.response.status);
          console.log("BACKEND RESPONSE:", error.response.data);
        }

      });
  }

  return (

    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background: 'linear-gradient(135deg, #cfe2ff, #f8f9fa)'
      }}
    >

      <div
        className="card shadow p-4"
        style={{ width: '320px' }}
      >

        <h4 className="text-center text-primary mb-4">
          Employee Login
        </h4>

        <form onSubmit={handleSubmit(onLogin)}>

          <div className="mb-3">

            <input
              type="text"
              placeholder="Username"
              className="form-control"
              {...register('username')}
            />

          </div>

          <div className="mb-3">

            <input
              type="password"
              placeholder="Password"
              className="form-control"
              {...register('password')}
            />

          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
          >
            Login
          </button>

        </form>

      </div>

    </div>
  );
}

export default Login;
