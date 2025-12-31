import React from 'react'

const page = () => {
  return (
    <div><figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="/code-1.jpg" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
        Coding is the language of the future! 🚀 Here's why it's crucial:

- Unlocks innovation: Coding fuels tech advancements, driving solutions for global challenges.
- Boosts career prospects: In-demand skill, high-paying jobs, and endless opportunities.
- Enhances problem-solving: Develops logical thinking, creativity, and analytical skills.
- Empowers digital literacy: Understands the tech shaping our world.
- Shapes the future: Coding = creativity + tech = endless possibilities! 💻🔥
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
       Rubina Sarfaraz
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        Staff Engineer, Algolia
      </div>
    </figcaption>
  </div>
</figure></div>
  )
}

export default page