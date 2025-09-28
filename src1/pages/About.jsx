import React from 'react'
import HighlightText from "../components/core/HomePage/HighlightText"
import BannerImage1 from "../assets/Images/aboutus1.webp"
import BannerImage2 from "../assets/Images/aboutus2.webp"
import BannerImage3 from "../assets/Images/aboutus3.webp"
import Quote from '../components/core/AboutPage/Quote'
import FoundingStory from "../assets/Images/FoundingStory.png"
import StatsComponent from '../components/core/AboutPage/Stats'
import LearningGrid from '../components/core/AboutPage/LearningGrid'
import ContactFormSection from '../components/core/AboutPage/ContactFormSection'
import Footer from '../components/common/Footer'

const About = () => {
  return (
    <div className='mx-auto'>
      {/* section 1 */}
      <section >
        <div className='flex flex-col items-center justify-center mx-auto bg-richblack-800'>
          <p className='text-richblack-400 mt-10 font-semibold mb-6'>About us</p>
          <header className='flex flex-col items-center justify-center mt-6'>
            <div className='flex flex-col text-2xl items-center text-white justify-center font-semibold'>Driving Innovation in Online Education for a
              <HighlightText text={"Brighter Future"} /></div>
            <p className='text-richblack-400 w-[65%] items-center mt-'>Studynotion is at the forefront of driving innovation in online education. We're passionate about creating a brighter future by offering cutting-edge courses, leveraging emerging technologies, and nurturing a vibrant learning community.</p>
          </header>
          <div className='flex gap-x-3 mx-auto mt-8 translate-y-1/4'>
            <img src={BannerImage1} alt='not Found' />
            <div className='flex flex-col relative items-center'>
              <img src={BannerImage2} alt="Not Found" />

              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-[10%] w-[90%] h-[200px] bg-[#E65C00] rounded-md opacity-[28%] blur-lg z-[-1]">{" "}</div>
            </div>
            <img src={BannerImage3} alt='not Found' />
          </div>
        </div>
      </section>

      {/* section 2 */}

      <section className='mt-10'>
        <div>
          <Quote />
        </div>
      </section>


      {/* section 3 */}

      <section>
        <div className='flex flex-col text-richblack-400 '>
          {/* foudning story wala div */}
          <div className='flex gap-4 mx-auto w-11/12 mt-16'>
            {/* founding story left box */}
            <div className='flex flex-col w-[50%] gap-2 mx-auto'>
              <h1 className='text-2xl text-pink-800 font-semibold'>Our Founding Story</h1>

              <p>Our e-learning platform was born out of a shared vision and passion for transforming education. It all began with a group of educators, technologists, and lifelong learners who recognized the need for accessible, flexible, and high-quality learning opportunities in a rapidly evolving digital world.</p>

              <p>As experienced educators ourselves, we witnessed firsthand the limitations and challenges of traditional education systems. We believed that education should not be confined to the walls of a classroom or restricted by geographical boundaries. We envisioned a platform that could bridge these gaps and empower individuals from all walks of life to unlock their full potential.</p>
            </div>
            {/* foudning story right box */}
            <div className='flex items-center justify-center w-[50%]'>
              <img src={FoundingStory} alt='not found' />
            </div>
          </div>

          {/* vision and mission wala parent div */}
          <div className='flex flex-row gap-8 items-center justify-center mx-auto mt-16 w-11/12 gap-2'>
            {/* left box */}
            <div className='flex flex-col gap-2 text-richblack-200 w-[50%]'>
              <h1 className='text-pink-600'>Our Vision</h1>
              <p>With this vision in mind, we set out on a journey to create an e-learning platform that would revolutionize the way people learn. Our team of dedicated experts worked tirelessly to develop a robust and intuitive platform that combines cutting-edge technology with engaging content, fostering a dynamic and interactive learning experience.</p>
            </div>

            {/* right box */}
            <div className='flex flex-col gap-2 text-richblack-200 w-[50%]'>
              <h1 className='text-pink-600'>  
                Our Mission
              </h1>
              <p>Our mission goes beyond just delivering courses online. We wanted to create a vibrant community of learners, where individuals can connect, collaborate, and learn from one another. We believe that knowledge thrives in an environment of sharing and dialogue, and we foster this spirit of collaboration through forums, live sessions, and networking opportunities.</p>
            </div>
          </div>
        </div>
      </section>

      {/* section 4 */}
      <StatsComponent />


      {/* section 5 */}
      <section className='mx-auto flex flex-col items-center justify-between gap-5 mb-[140px]'>
        <LearningGrid />
        <ContactFormSection />
      </section>

      <section>
        <div>
          Reviews from other learners
          {/* <ReviewSlider /> */}
        </div>
      </section>

      <Footer />

    </div>
  )
}

export default About
