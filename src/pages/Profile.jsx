function Profile() {

  const username = localStorage.getItem("username");

  return (
    <div>
      <h2>Profile Page</h2>
      <p>Name : {username}</p>
    </div>
  );
}

export default Profile;