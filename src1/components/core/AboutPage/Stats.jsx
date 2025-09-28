import React from 'react'


const Stats = [
    {count: "5K", label: "Active Students"},
    {count: "10+", label: "Mentors"},
    {count: "200+", label: "Courses"},
    {count: "50+", label: "Awards"},
];

const StatsComponent = () => {
  return (
    <section className='bg-richblack-800 mt-10'>
        <div className='flex w-full items-center justify-center'>
            <div className='flex gap-x-16 items-center justify-between mt-6 font-semibold mb-6'>
                {
                    Stats.map( (data, index) => {
                        return (
                            <div key={index}>
                                <h1 className='text-4xl text-white'>
                                    {data.count}
                                </h1>
                                <h2 className='text-richblack-400'>
                                    {data.label}
                                </h2>
                            </div>
                        )
                    } )
                }
            </div>
        </div>
    </section>
  )
}

export default StatsComponent
