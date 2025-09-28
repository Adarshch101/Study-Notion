import React from 'react'
import CTAButton from "../HomePage/Button"
import HighlightText from './HighlightText'
import { FaArrowRight } from "react-icons/fa"
import { TypeAnimation } from 'react-type-animation'
import {motion} from "framer-motion"

const CodeBlocks = ({
    position, heading, subheading, ctabtn1, ctabtn2, codeblock, backgroudGradient, codeColor
}) => {
    return (
        <div className={`flex ${position} my-20 justify-between gap-10`}>

            {/*Section 1*/}
            <div className='w-[50%] flex flex-col gap-8'>
                {heading}
                <div className='text-richblack-300 font-bold '>
                    {subheading}
                </div>

                <div className='flex gap-7 mt-7'>
                    <CTAButton active={ctabtn1.active} linkto={ctabtn1.linkto}>
                        <div className='flex gap-2 items-center'>
                            {ctabtn1.btnText}
                            <motion.div
                                animate={{ x: [0, 15, 0] }}
                                transition={{ repeat: Infinity, duration: 1.5 }}
                                className=" transform translate-y-1/2 text-center"
                            >
                                <FaArrowRight />
                            </motion.div>
                        </div>
                    </CTAButton>

                    <CTAButton active={ctabtn2.active} linkto={ctabtn2.linkto}>
                        {ctabtn2.btnText}
                    </CTAButton>
                </div>


            </div>

            {/*Section 2*/}
            <div className=' h-fit  flex flex-row text-10[px] w-[100%] py-4 lg:w-[500px]'>
                {/*HW -> BG gradient*/}

                <div className='text-center flex flex-col w-[10%] text-richblack-400 font-inter font-bold'>
                    <p>1</p>
                    <p>2</p>
                    <p>3</p>
                    <p>4</p>
                    <p>5</p>
                    <p>6</p>
                    <p>7</p>
                    <p>8</p>
                    <p>9</p>
                    <p>10</p>
                    <p>11</p>
                    <p>12</p>
                    <p>13</p>
                    <p>14</p>
                </div>

                <div
                    className="w-[90%] flex flex-col gap-2 font-bold font-mono pr-2"
                    style={{
                        background: 'linear-gradient(90deg, #ff512f, #dd2476, #24c6dc, #5433ff, #20bdff)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        textShadow: `2px 2px 6px rgba(0,0,0,0.5),
                                      0 0 10px rgba(255,81,47,0.7),
                                      0 0 18px rgba(84,51,255,0.6)`
                    }}>
                    <TypeAnimation
                        sequence={[codeblock, 7000, ""]}
                        repeat={Infinity}
                        cursor={true}
                        style={
                            {
                                whiteSpace: "pre-line",
                                display: "block",
                            }
                        }
                    />
                </div>

            </div>


        </div>
    )
}

export default CodeBlocks
