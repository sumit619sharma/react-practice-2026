import React from 'react'

const UserCard = ({user}) => {
  console.log(user);
  return (
    <div className="bg-white p-4 rounded shadow">
      <img src={user.image} alt={user.firstName} className="w-24 h-24 rounded-full mb-4"/>
      <h2 className="text-xl font-bold">{user.firstName + user.lastName}</h2>
      <p className="text-gray-600">{user.email}</p>
      
    </div>
  )
}

export default UserCard