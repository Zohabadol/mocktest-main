import { ProfileSkeleton } from "@/components/skeleton";
import { Toastify } from "@/components/toastify";
import { privetRequest } from "@/config/axios.config";
import { networkErrorHandeller } from "@/utils/helpers";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const ProfilePage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [profilePic, setProfilePic] = useState(null);
  const fileInputRef = useRef(null);
  const [chageImage, setChangeImage] = useState(false);  
  const [loading, setLoading] = useState(true);

  const fetchProfile = useCallback(async () => {
    setLoading(true);
    try {
      const res = await privetRequest.get("profile");
      if (res?.status === 200) {
        setFormData(res?.data?.data);
        setLoading(false);
      }
    } catch (error) {
      networkErrorHandeller(error);
    }
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value, _method: "PUT" }));
  };

  const handleImageClick = () => {
    if (isEditing || fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e) => {
    setChangeImage(true);
    const file = e.target.files[0];
    if (file) {
      setProfilePic(file);
      setFormData((prev) => ({ ...prev, profile_pic: file, _method: "PUT" }));
    } else {
      setProfilePic(null);
      setFormData((prev) => ({ ...prev, profile_pic: null }));
    }
  };

  const handleSave = async () => {
    try {
      const updatedData = { ...formData };

      if (!chageImage) {
        updatedData.profile_pic = null; 
      }

      const res = await privetRequest.post("profile", updatedData);
      if (res?.status === 200) {
        Toastify.Success("প্রোফাইল সফলভাবে আপডেট করা হয়েছে");
        setIsEditing(false);
        fetchProfile();
      }
    } catch (error) {
      Toastify.Error("প্রোফাইল আপডেট করতে ব্যর্থ হয়েছে");
    }
  };

  if (loading) {
    return <ProfileSkeleton />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-4xl p-8 bg-white rounded-lg border-primary border-dashed border-2">
        <div className="flex items-center gap-6">
          <div className="relative rounded-full w-32 h-32">
            {formData?.profile_pic ? (
              <Image
                height={200}
                width={200}
                src={`${process.env.NEXT_PUBLIC_API_SERVER}${formData?.profile_pic}`}
                alt="ব্যবহারকারীর প্রোফাইল"
                className={`w-full h-full border-4 border-primary rounded-full object-cover ${
                  isEditing ? "cursor-pointer hover:opacity-75" : ""
                }`}
                onClick={handleImageClick}
              />
            ) : (
              <Image
                height={200}
                width={200}
                src={`/images/profile.jpg`}
                alt="ব্যবহারকারীর প্রোফাইল"
                className={`w-full h-full rounded-full object-cover ${
                  isEditing ? "cursor-pointer hover:opacity-75" : ""
                }`}
                onClick={handleImageClick}
              />
            )}
            {isEditing && (
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
              />
            )}
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-800">{formData?.name}</h1>
            <p className="text-gray-600">{formData?.designation}</p>
            <p className="mt-2 text-gray-500">{formData?.email}</p>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-2xl font-semibold text-gray-700">প্রোফাইল বিবরণ</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <div>
              <label className="block text-gray-600 font-medium">পূর্ণ নাম</label>
              {isEditing ? (
                <input
                  type="text"
                  name="name"
                  value={formData?.name || ""}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <p className="text-gray-800">{formData?.name || "N/A"}</p>
              )}
            </div>
            <div>
              <label className="block text-gray-600 font-medium">পদবি</label>
              {isEditing ? (
                <input
                  type="text"
                  name="designation"
                  value={formData?.designation || ""}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <p className="text-gray-800">{formData?.designation}</p>
              )}
            </div>
            <div>
              <label className="block text-gray-600 font-medium">ইমেইল ঠিকানা</label>
              {isEditing ? (
                <input
                  type="email"
                  name="email"
                  value={formData?.email || ""}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <p className="text-gray-800">{formData?.email}</p>
              )}
            </div>
            <div>
              <label className="block text-gray-600 font-medium">ফোন নম্বর</label>
              {isEditing ? (
                <input
                  type="text"
                  name="phone"
                  value={formData?.phone || ""}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <p className="text-gray-800">{formData?.phone}</p>
              )}
            </div>
          </div>
          <div className="mt-6 flex space-x-4">
            <button onClick={handleEditToggle} className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-400 focus:outline-none">
              {isEditing ? "বাতিল করুন" : "পরিবর্তন করুন"}
            </button>
            {isEditing && (
              <button onClick={handleSave} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 focus:outline-none">
                সংরক্ষণ করুন
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
