import { motion } from 'framer-motion'

function App() {
  return (
    <main className="grid min-h-screen place-items-center bg-zinc-950 px-6 text-zinc-100">
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full max-w-xl rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-2xl shadow-black/30 sm:p-12"
      >
        <p className="mb-4 text-sm font-medium tracking-[0.2em] text-violet-300 uppercase">
          Vite · React · Tailwind · Motion
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Onkfolio
        </h1>
        <p className="mt-4 max-w-md leading-7 text-zinc-400">
          Your fresh workspace is ready. Start building your portfolio here.
        </p>
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="mt-8 rounded-full bg-violet-300 px-5 py-3 font-medium text-zinc-950"
        >
          Let&apos;s build
        </motion.button>
      </motion.section>
    </main>
  )
}

export default App
