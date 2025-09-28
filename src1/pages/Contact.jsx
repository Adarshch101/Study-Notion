import React, { useState, useEffect } from "react"
import { HiChatBubbleLeftRight } from 'react-icons/hi2';
import { FaGlobeAmericas } from 'react-icons/fa';
import { MdCall } from 'react-icons/md';
import { useForm } from "react-hook-form";
import CountryCode from "../data/countrycode.json";
import Footer from "../components/common/Footer";


const Contact = () => {
    const { loading, setLoading } = useState(false);
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitSuccessful }
    } = useForm();


    const submitContactUsForm = async (data) => {
        console.log("Logging Data", data);
        try {
            setLoading(true);
            // const response = await apiConnector("POST", contactusEndpoint.CONTACT_US_API, data);
            const response = { status: "OK" };
            console.log("Logging response", response);
            setLoading(false);
        }
        catch (error) {
            console.log("Error:", error.message);
            setLoading(false);
        }
    }

    useEffect(() => {
        if (isSubmitSuccessful) {
            reset({
                email: "",
                firstname: "",
                lastname: "",
                message: "",
                phoneNo: "",
            })
        }
    }, [reset, isSubmitSuccessful]);

    return (
        <div className="text-white">
            <div className="flex flex-row mb-8 mx-auto gap-10 w-11/12">
                <div className="flex flex-col items-center w-[30%] rounded px-6 py-6 bg-richblack-700 mt-10">
                    <div className="flex flex-col">
                        <div className="flex flex-row gap-2 font-semibold items-center px-2 py-2">
                            <HiChatBubbleLeftRight />
                            <p>Chat With Us</p>
                        </div>
                        <span>Our Friendly team is here to help.</span>
                        <span>@mail address</span>
                    </div>
                    <div className="flex flex-col">
                        <div className="flex flex-row gap-2 font-semibold items-center px-2 py-2">
                            <FaGlobeAmericas />
                            <p>Visit Us</p>
                        </div>
                        <span>Come and say hello at our office HQ.</span>
                        <span>Here is the location / address</span>
                    </div>
                    <div className="flex flex-col">
                        <div className="flex flex-row gap-2 font-semibold items-center px-2 py-2">
                            <MdCall />
                            <p>Call Us</p>
                        </div>
                        <span>mMon - Fri From 8am to 5pm.</span>
                        <span>+123 456 789</span>
                    </div>
                </div>
                <div className="flex flex-col items-center  mx-auto w-[60%] mt-10 bg-richblack-900 px-2 py-6 shadow-[2px_2px_10px_white] rounded-md">
                    <div className="flex flex-col">
                        <p className="font-bold text-2xl">Got a Idea? We've got the skills.</p>
                        <p className="font-bold text-2xl">Let's team Up</p>
                        <p className="text-richblack-300">Tell us more about yourself and what you're got in mind</p>
                    </div>

                    <form onSubmit={handleSubmit(submitContactUsForm)}>

                        <div className='flex flex-col gap-8 mt-8'>
                            <div className='flex gap-5'>
                                {/* firstName */}
                                <div className='flex flex-col'>
                                    <label htmlFor='firstname' >First Name</label>
                                    <input
                                        type='text'
                                        name='firstname'
                                        id='firstname'
                                        placeholder='Enter first name'
                                        className='text-white bg-richblack-800 rounded-md px-3 py-2 shadow-[0_0.5px_2px_rgba(255,255,255,0.8)]'
                                        {...register("firstname", { required: true })}
                                    />
                                    {
                                        errors.firstname && (
                                            <span>
                                                Please enter Your name
                                            </span>
                                        )
                                    }
                                </div>

                                {/* lastName */}
                                <div className='flex flex-col'>
                                    <label htmlFor='lastname'>Last Name</label>
                                    <input
                                        type='text'
                                        name='lastname'
                                        id='lastname'
                                        className='text-white bg-richblack-800 rounded-md px-3 py-2 shadow-[0_0.5px_2px_rgba(255,255,255,0.8)]'
                                        placeholder='Enter Last name'
                                        {...register("lastname")}
                                    />

                                </div>

                            </div>


                            {/* email */}
                            <div className='flex flex-col'>
                                <label htmlFor='email'>Email Address</label>
                                <input
                                    type='email'
                                    name='email'
                                    id='email'
                                    className='text-white bg-richblack-800 rounded-md px-3 py-2 shadow-[0_0.5px_2px_rgba(255,255,255,0.8)]'
                                    placeholder='Enter email Address'
                                    {...register("email", { required: true })}
                                />
                                {
                                    errors.email && (
                                        <span>
                                            Please enter your email address
                                        </span>
                                    )
                                }
                            </div>

                            {/* phoneNo */}
                            <div className='flex flex-col'>

                                <label htmlFor='phonenumber'>Phone Number</label>

                                <div className='flex flex-row gap-1'>
                                    {/* dropdown */}

                                    <select
                                        name='dropdown'
                                        id="dropdown"
                                        className='bg-white rounded-md w-[50px] text-black'
                                        {...register("countrycode", { required: true })}
                                    >
                                        {
                                            CountryCode.map((element, index) => {
                                                return (
                                                    <option key={index} value={element.code}>
                                                        {element.code}
                                                    </option>
                                                )
                                            })
                                        }
                                    </select>

                                    <input
                                        type='number'
                                        name='phonenumber'
                                        id='phonenumber'
                                        placeholder='12345 67890'
                                        className='w-[calc(100%-50px)] text-white bg-richblack-800 rounded-md px-3 py-2 shadow-[0_0.5px_2px_rgba(255,255,255,0.8)]'
                                        {...register("phoneNo",
                                            {
                                                required: { value: true, message: "Please enter Phone Number" },
                                                maxLength: { value: 10, message: "Invalid Phone Number" },
                                                minLength: { value: 8, message: "Invalid Phone Number" }
                                            })}
                                    />

                                </div>
                                {
                                    errors.phoneNo && (
                                        <span>
                                            {errors.phoneNo.message}
                                        </span>
                                    )
                                }

                            </div>

                            {/* message */}
                            <div className='flex flex-col'>
                                <label htmlFor='message'>Message</label>
                                <textarea
                                    name='message'
                                    id='message'
                                    cols="30"
                                    className='text-white bg-richblack-800 rounded-md px-3 py-2 shadow-[0_0.5px_2px_rgba(255,255,255,0.8)]'
                                    rows="7"
                                    placeholder='Enter Your message here'
                                    {...register("message", { required: true })}
                                />
                                {
                                    errors.message && (
                                        <span>
                                            PLease enter your message.
                                        </span>
                                    )
                                }
                            </div>

                            <button type='submit'
                                className='rounded-md bg-yellow-50 text-center px-6 py-2 text-[16px] font-bold text-black shadow-[0_0.5px_12px_yellow]'>
                                Send Message
                            </button>
                        </div>

                    </form>
                </div>
            </div>
            <div className="flex items-center font-bold w-11/12 justify-center text-3xl">
                <p>Review From Other Learners</p>
            </div>
            <Footer/>
        </div>
    );
}

export default Contact;