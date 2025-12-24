import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <>
      <Navbar />
      <div className="p-6">
        <h1 className="text-xl font-bold">Profile</h1>
        <p>Email: {user.email}</p>
      </div>
    </>
  );
};

export default Profile;
