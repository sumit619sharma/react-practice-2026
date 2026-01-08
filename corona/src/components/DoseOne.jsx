import React from 'react'
import { setDoseOneStatus } from '../redux/userInfoSlice'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
export const DoseOne = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleComplete = (e) => {
        dispatch(setDoseOneStatus("completed"));
        navigate("/");
    }
  return (
    <div>
        <h1>DoseOne</h1>
        <button onClick={handleComplete}>complete dose 1</button>
    </div>
  )
}

export default DoseOne
