// To use your photo: put it in src/assets/images/ and
// import photo from '../assets/images/me.jpg'
// then replace the placeholder div with <img src={photo} alt="Your Name" className="aspect-square w-48 rounded-2xl object-cover" />

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl scroll-mt-16 px-4 py-20">
      <h2 className="mb-8 text-3xl font-bold text-slate-900 dark:text-white">About me</h2>
      <div className="grid items-center gap-10 md:grid-cols-[200px_1fr]">
        <div className="flex aspect-square w-48 items-center justify-center rounded-2xl bg-slate-200 text-slate-500 dark:bg-slate-800">
          Photo
        </div>
        <div className="space-y-4 text-slate-600 dark:text-slate-400">
          <p>
            Write a few sentences about yourself: what you're studying, what you like building, and what
            you're looking for next.
          </p>
          <p>Add a second paragraph about interests outside code if you like.</p>
        </div>
      </div>
    </section>
  )
}
