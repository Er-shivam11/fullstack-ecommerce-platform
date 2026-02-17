import { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";

const SellerProfile = ({ userId }) => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axiosInstance.get(`/sellers/${userId}/`);
        setProfile(response.data);
      } catch (error) {
        console.error("Error fetching seller profile", error);
      }
    };
    fetchProfile();
  }, [userId]);

  if (!profile) return <p>Loading...</p>;

  return (
    <div>
      <h2>{profile.store_name}</h2>
      <p>{profile.bio}</p>
    </div>
  );
};

export default SellerProfile;
