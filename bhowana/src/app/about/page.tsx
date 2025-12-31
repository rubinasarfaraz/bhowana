import React from 'react'

const page = () => {
  return (
    <div> {
       (
        <div><figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
      <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="/code-1.jpg" alt="" width="384" height="512"/>
      <div className="pt-6 md:p-8 text-center md:text- space-y-4">
        <blockquote>
          <p className="text-lg font-medium">
           Hye 
           I am Rubina Sarfraz Khan.
           I am the employe of AI compnany as astaff engineer.
           I am trying to batter my skills in next js an react js.
           My aim is to become full stack developer.
           And i want to make my career in AI field. 
          </p>
        </blockquote>
        <figcaption className="font-medium">
          <div className="text-red-500 dark:text-green-400">
            Rubina Sarfraz Khan
          </div>
          <div className="text-slate-700 dark:text-slate-500">
            Staff Engineer, AI
          </div>
        </figcaption>
      </div>
    </figure></div>
      )
    }
    
    </div>
  )
}

export default page