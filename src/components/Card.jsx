import React from 'react'

const Card = () => {
  return (
    <div className='h-105 w-75 dark:bg-black dark:shadow-lg dark:shadow-blue-600 dark:text-white border-blue-950 border-2 rounded-2xl p-3 text-center'>
        <h2 className='text-3xl font-poppins font-bold dark:text-blue-600 ' >How to apply dark mode</h2>
        <p className='text-lg font-poppins font-medium leading-6.25 mt-3'>To apply dark mode in your React application, you can use the useTheme hook to manage the theme state and toggle between light and dark modes. You can also use Tailwind CSS to style your components based on the current theme.</p>
        <button className=' border-2 border-blue-950  font-poppins text-xl cursor-pointer dark:bg-blue-600 dark:border-0  px-6 py-2 rounded-full mt-4  transition-colors duration-300'>Learn More</button>
    </div>
  )
}

export default Card