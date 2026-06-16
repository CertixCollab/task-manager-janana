import { Link, Outlet } from "react-router-dom";

function Dashboard() {
  return (
    <div className="p-5">

      <h1>Dashboard</h1>

      <div className="flex gap-5 my-3">
        <Link to="profile">Profile</Link>
        <Link to="settings">Settings</Link>
      </div>

      <Outlet />

    </div>
  );
}

export default Dashboard;