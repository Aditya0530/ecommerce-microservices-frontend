// import axios from 'axios';
// import React, { useEffect } from 'react';
// import { useForm } from 'react-hook-form';
// import { useNavigate } from 'react-router-dom';
// import '../../css/Update.css';

// function Update() {
//   const navigate = useNavigate();
//   const { register, handleSubmit, setValue, formState: { errors } } = useForm();

//   const userJson = localStorage.getItem("user");
//   const { username, userId, name, password, email, address, mobileno } = JSON.parse(userJson);

//   useEffect(() => {
//     setValue('userId', userId);
//     setValue('name', name);
//     setValue('username', username);
//     setValue('email', email);
//     setValue('password', password);
//   }, [userId, setValue]);

//   const updateData = (data) => {
//     axios.put('http://localhost:9294/user/updateAll/${userId}', data);
//     localStorage.clear();
//     navigate('/');
//   };

//   return (
//     <div className="update-wrapper">
//       <div className="update-card">
//         <h2>Update Employee</h2>
//         <form onSubmit={handleSubmit(updateData)}>
//           <label className="form-label">User ID</label>
//           <input type="number" className="form-control" {...register("userId")} readOnly />

//           <label className="form-label">Name</label>
//           <input type="text" className="form-control" {...register("name", { required: true })} />

//           <label className="form-label">Username</label>
//           <input type="text" className="form-control" {...register("username", { required: true })} />

//           <label className="form-label">Email</label>
//           <input type="email" className="form-control" {...register("email", { required: true })} />

//           <label className="form-label">Password</label>
//           <input type="text" className="form-control" {...register("password", { required: true })} />

//           <button type="submit" className="btn btn-success mt-3">Update</button>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default Update;


import axios from 'axios';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import '../../css/Update.css';

function Update() {

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm();

  const userJson = localStorage.getItem("user");

  const {
    username,
    userId,
    name,
    password,
    email
  } = JSON.parse(userJson);


  // =========================
  // SET USER DATA
  // =========================

  useEffect(() => {

    setValue('userId', userId);
    setValue('name', name);
    setValue('username', username);
    setValue('email', email);
    setValue('password', password);

  }, [userId, name, username, email, password, setValue]);


  // =========================
  // UPDATE USER
  // =========================

  const updateData = async (data) => {

    try {

      await axios.put(
        `http://localhost:9294/user/updateAll/${userId}`,
        data
      );

      alert("User updated successfully!");

      // Update localStorage with new data
      localStorage.setItem(
        "user",
        JSON.stringify(data)
      );

      navigate("/");

    } catch (error) {

      console.error("Update Error:", error);

      alert("Failed to update user");

    }

  };


  // =========================
  // DELETE USER
  // =========================

  const deleteUser = async () => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete your account?"
    );

    if (!confirmDelete) {
      return;
    }

    try {

      await axios.delete(
        `http://localhost:9294/user/deleteUser/${userId}`
      );

      alert("User deleted successfully!");

      // Remove login data
      localStorage.removeItem("user");
      localStorage.removeItem("buyNowProduct");

      navigate("/");

    } catch (error) {

      console.error("Delete Error:", error);

      if (error.response) {
        console.log(error.response.data);
      }

      alert("Failed to delete user");

    }

  };


  return (

    <div className="update-wrapper">

      <div className="update-card">

        <h2>Update User</h2>

        {/* UPDATE FORM */}

        <form onSubmit={handleSubmit(updateData)}>

          <label className="form-label">
            User ID
          </label>

          <input
            type="number"
            className="form-control"
            {...register("userId")}
            readOnly
          />


          <label className="form-label">
            Name
          </label>

          <input
            type="text"
            className="form-control"
            {...register("name", {
              required: true
            })}
          />


          <label className="form-label">
            Username
          </label>

          <input
            type="text"
            className="form-control"
            {...register("username", {
              required: true
            })}
          />


          <label className="form-label">
            Email
          </label>

          <input
            type="email"
            className="form-control"
            {...register("email", {
              required: true
            })}
          />


          <label className="form-label">
            Password
          </label>

          <input
            type="text"
            className="form-control"
            {...register("password", {
              required: true
            })}
          />


          {/* UPDATE BUTTON */}

          <button
            type="submit"
            className="btn btn-success mt-3"
          >
            Update
          </button>


          {/* DELETE BUTTON */}

          <button
            type="button"
            className="btn btn-danger mt-3 ms-2"
            onClick={deleteUser}
          >
            Delete Account
          </button>

        </form>

      </div>

    </div>

  );
}

export default Update;