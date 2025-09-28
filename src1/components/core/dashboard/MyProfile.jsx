import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import IconButton from "../../common/IconButton";
import { FiEdit } from "react-icons/fi";

const MyProfile = () => {
    const { user } = useSelector((state) => state.profile);
    const navigate = useNavigate();

    return (
        <div className="flex items-center justify-center mx-auto w-10/12 absolute overflow-hidden scrollbar-hide  bg-richblack-900">
            <div className="text-white  flex flex-col mb-10 w-[60%]">
                <h1 className="text-3xl font-semibold">My Profile</h1>

                {/* Profile Header */}
                <div className="flex flex-col  gap-4 mt-10 bg-richblack-800 px-4 py-6 rounded-md">
                    <div className="flex items-center justify-between">

                        <div className="flex flex-row items-center px-5">
                            <img
                                src={user?.image}
                                alt={`profile-${user?.firstName}`}
                                className="aspect-square w-[78px] rounded-full object-cover"
                            />
                            <div className="px-4">
                                <p className="font-semibold">{user?.firstName + " " + user?.lastName}</p>
                                <p className="text-richblack-400">{user?.email}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-1 bg-yellow-200 rounded px-4 py-2 text-black">
                            <FiEdit />
                            <IconButton
                                text="Edit"
                                onclick={() => navigate("/dashboard/my-settings")}
                            />
                        </div>
                    </div>
                </div>

                {/* About Section */}
                <div className="flex flex-col gap-2 mt-8 bg-richblack-800 px-6 py-6 rounded-md w-full">
                    <div className="flex items-center justify-between">
                        <p className="font-semibold">About</p>
                        <div className="flex items-center gap-1 bg-yellow-200 rounded px-4 py-2 text-black">
                            <FiEdit />
                            <IconButton
                                text="Edit"
                                onclick={() => navigate("/dashboard/settings")}
                            />
                        </div>

                    </div>
                    <p>{user?.additionalDetails?.about ?? "Write Something about yourSelf"}</p>
                </div>

                {/* Personal Details Section */}
                <div className="flex flex-col gap-4 mt-8 bg-richblack-800 px-6 py-6 rounded-md w-full">
                    <div className="flex items-center justify-between">
                        <p className="font-semibold">Personal Details</p>
                        <div className="flex items-center gap-1 bg-yellow-200 rounded px-4 py-2 text-black">
                            <FiEdit />
                            <IconButton
                                text="Edit"
                                onclick={() => navigate("/dashboard/settings")}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                        <div>
                            <p className="text-sm text-richblack-300">First Name</p>
                            <p>{user?.firstName}</p>
                        </div>
                        <div>
                            <p className="text-sm text-richblack-300">Last Name</p>
                            <p>{user?.lastName}</p>
                        </div>
                        <div>
                            <p className="text-sm text-richblack-300">Email</p>
                            <p>{user?.email}</p>
                        </div>
                        <div>
                            <p className="text-sm text-richblack-300">Gender</p>
                            <p>{user?.additionalDetails?.gender ?? "Add gender"}</p>
                        </div>
                        <div>
                            <p className="text-sm text-richblack-300">Phone Number</p>
                            <p>{user?.additionalDetails?.contactNumber ?? "Add contact number"}</p>
                        </div>
                        <div>
                            <p className="text-sm text-richblack-300">Date of Birth</p>
                            <p>{user?.additionalDetails?.dateOfBirth ?? "Add a date of birth"}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MyProfile;