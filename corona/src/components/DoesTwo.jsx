


import React from 'react'
import { setDoseTwoStatus } from '../redux/userInfoSlice'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
export const DoesTwo = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleComplete = (e) => {
        dispatch(setDoseTwoStatus("completed"));
        navigate("/");
    }
  return (
    <div>
        <h1>DoesTwo</h1>
        <button onClick={handleComplete}>complete dose 2</button>
    </div>
  )
}

export default DoesTwo
