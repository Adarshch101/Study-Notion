import React from 'react'
import ContactUsForm from '../../ContactPage/ContactUsForm'

const ContactFormSection = () => {
  return (
    <div className='mx-auto text-richblack-400 flex flex-col items-center justify-center gap-2'>
      <h1 className='text-2xl font-semibold text-white'>
        Get in Touch
      </h1>
      <p className='text-richblack-400'>  
        We'd love to here for you, Please fill out this form.
      </p>
      <div className='mt-10'>
        <ContactUsForm />
      </div>
    </div>
  )
}

export default ContactFormSection
