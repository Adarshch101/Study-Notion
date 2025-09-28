import React from 'react'
import Instructor from "../../../assets/Images/Instructor.png"
import HighlightText from './HighlightText'
import CTAButton from "../HomePage/Button"
import { FaArrowRight } from 'react-icons/fa'
import { motion } from "framer-motion"
const InstructorSection = () => {
  return (
    <div className='mt-16'>
      <div className='flex flex-row gap-20 items-center'>

        <div className='w-[50%] shadow-[-10px_-10px_2px_white]'>
          <img
            src={Instructor}
            alt=""
            className='shadow-white'
          />
        </div>

        <div className='w-[50%] flex flex-col gap-10'>
          <div className='text-4xl font-semobold w-[50%]'>
            Become an
            <HighlightText text={"Instructor"} />
          </div>

          <p className='font-medium text-[16px] w-[80%] text-richblack-300'>
            Instructors from around the world teach millions of students on StudyNotion. We provide the tools and skills to teach what you love.
          </p>

          <div className='w-fit'>
            <CTAButton active={true} linkto={"/signup"}>
              <div className='flex flex-row gap-2 items-center'>
                Start Learning Today
                <motion.div
                  animate={{ x: [0, 15, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className=" transform translate-y-1/2 text-center"
                >
                  <FaArrowRight />
                </motion.div>
              </div>
            </CTAButton>
          </div>


        </div>

      </div>
    </div>
  )
}

export default InstructorSection
