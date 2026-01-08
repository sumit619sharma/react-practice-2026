import React from 'react'


import { setDoseThreeStatus } from '../redux/userInfoSlice'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'

export const DoseThree = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleComplete = (e) => {
        dispatch(setDoseThreeStatus("completed"));
        navigate("/");
    }

  return (
    <div>
        <h1>DoseThree</h1>
        <button onClick={handleComplete}>complete dose 3</button>
    </div>
  )
}

export default DoseThree
