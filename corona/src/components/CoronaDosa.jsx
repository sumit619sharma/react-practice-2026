import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setUser } from '../redux/userInfoSlice';
const CoronaDosa = () => {
    
    const dispatch = useDispatch();
    const {userInfo,  doseOne, doseTwo,  doseThree, isSubmitted} = useSelector((state) => state.user);
    
    console.log("userInfo in CoronaDosa:", userInfo);   

    const handleInputs = (field, value) => {
       dispatch(setUser({key: field, value: value}));
    }

    const handleSubmit = (e) => {
        e.preventDefault();
       dispatch(setUser({key: "isSubmitted", value: true}));
    };

  return (
    <div>
        <h1>CoronaDosa</h1>

     {isSubmitted ?
      <p>User Details: 
        name: {userInfo.name}, 
        email: {userInfo.email}, 
        martialStatus: {userInfo.martialStatus}
        </p> : 
       <div>
            <form onSubmit={handleSubmit} style={{display:"flex", flexDirection:"column", justifyContent:"flex-start", alignItems:"center", gap:"10px"}}>
                <input value={userInfo.name} onChange={(e) => handleInputs("name", e.target.value)}  type="text" placeholder='name' />
                <input value={userInfo.email} onChange={(e) => handleInputs("email", e.target.value)} type="email" placeholder='email' />
                <select value={userInfo.martialStatus} onChange={(e) => handleInputs("martialStatus", e.target.value)}>
                    <option value="">select martial status</option>
                    <option value="single">Single</option>
                    <option value="married">Married</option>
                </select>
                {userInfo.martialStatus === "married" && (
                     <input value={userInfo.spouse} onChange={(e) => handleInputs("spouse", e.target.value)}  type="text" placeholder='spouse name' />
               
                )}
                <button type='submit'>Submit Details</button>
            </form>
        </div>
        }

        {isSubmitted && (
            
            <div style={{display:"flex", justifyContent:"space-around", gap:"10px", marginTop:"20px"}}>
                <div>
                    <h3>Dose 1</h3>
                    <p>Status: {doseOne}</p>
                    <button><Link to="/dose-one">Get Dose 1</Link></button>
                </div>
                <div>
                    <h3>Dose 2</h3>
                    <p>Status: {doseTwo}</p>
                    <button><Link to="/dose-two">Get Dose 2</Link></button>
                </div>
                 <div>
                    <h3>Dose 3</h3>
                    <p>Status: {doseThree}</p>
                    <button><Link to="/dose-three">Get Dose 3</Link></button>
                </div>
            </div>
        )}

        </div>
    
  )
}

export default CoronaDosa