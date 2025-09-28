import React, { useState } from "react";
import { sidebarLinks } from "../../../data/dashboard-links";
import { logout } from "../../../services/operations/authAPI";
import { useDispatch, useSelector } from "react-redux";
import SidebarLink from "./SidebarLink";
import {VscSignOut } from "react-icons/vsc";
import {useNavigate } from "react-router-dom";
import ConfirmationModal from "../../common/ConfirmationModal";

const Sidebar = () => {

    const { user, loading: profileLoading } = useSelector((state) => state.profile);
    const { loading: authLoading } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [confirmationModal,setConfirmationModal] = useState(null);

    if (authLoading || profileLoading) {
        return (
            <div className="mt-18">
                Loading....
            </div>
        );
    }

    return (
        <div>
            <div className="flex flex-col min-w-[222px] lg:h-[800px] text-richblack-300 border-r-[1px] border-r-richblack-700 h-[calc(100vh-3.5rem)] bg-richblack-800 py-10">

                <div className="flex flex-col">
                    {
                        sidebarLinks.map((link, index) => {
                            if (link.type && user?.accountType !== link.type) {
                                return null;
                            }
                            return (
                                <SidebarLink link={link} iconsName={link.icon} key={link.id} />
                            )
                        })
                    }
                </div>

                <div className="mx-auto mt-6 mb-6 h-[1px] w-10/12 bg-richblack-600"></div>

                <div className="flex flex-col">
                    <SidebarLink link={{ name: "Settings", path: "/dashboard/settings" }} iconsName={"VscSettingsGear"} />
                    <button 
                    onClick={()=>setConfirmationModal({
                         text1:"Are You Sure ?",
                        text2:"You will be Logged Out of your Account",
                        bt1Text:"LogOut",
                        btn1Handler:()=>dispatch(logout(navigate)),
                        btn2Text:"Cancel",
                        btn2Handler:()=>setConfirmationModal(null),
                    })} className="text-sm font-medium text-richblack-300">
                        <div className="flex items-center gap-2 px-8 py-2">
                            <VscSignOut className="text-lg"/>
                            <span>Log Out</span>
                        </div>
                    </button>
                </div>

            </div>
            {
                confirmationModal && <ConfirmationModal modalData={confirmationModal}/>
            }
        </div>
    );
}

export default Sidebar;