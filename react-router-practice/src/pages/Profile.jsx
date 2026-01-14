import React from 'react'
import UserCard from '../Components/UserCard'
import useUser from '../hooks/useUser'
const Profile = () => {
  const {user, loading,error} = useUser();

  if(loading) {
    return <div>Loading...</div>
  }
  if(error) {
    return <div>Error: {error}</div>
  }

  return (
    <div>
      <h1>Profile Page</h1>
      {user && <UserCard user={user} />}
    </div>
  )
}

export default Profile