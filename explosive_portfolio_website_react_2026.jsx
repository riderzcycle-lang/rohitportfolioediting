import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Mail, ArrowRight, Play, Star, Zap, Sparkles, MousePointerClick } from 'lucide-react'

export default function PortfolioWebsite() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const { scrollYProgress } = useScroll()
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1])
  const smoothProgress = useSpring(scaleX, { stiffness: 120, damping: 20 })

  useEffect(() => {
    const moveCursor = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', moveCursor)
    return () => window.removeEventListener('mousemove', moveCursor)
  }, [])
  const floatingIcons = [Zap, Sparkles, Play, Star, MousePointerClick]

  const premiumTags = ['Cinematic', 'Luxury', 'Viral', 'Motion FX', 'Premium', 'Creative']

  const dashboardItems = [
    {
      title: 'Upload New Project',
      desc: 'Add your latest edits, thumbnails and preview videos instantly.'
    },
    {
      title: 'Manage Reviews',
      desc: 'Update client reviews, star ratings and testimonials anytime.'
    },
    {
      title: 'Customize Portfolio',
      desc: 'Change project titles, categories, skills and featured sections.'
    },
    {
      title: 'Track New Leads',
      desc: 'View contact requests and incoming client messages quickly.'
    }
  ]

  const projects = [
    {
      title: 'Luxury Brand Reel',
      category: 'Commercial Editing',
      desc: 'Cinematic brand storytelling with luxury motion graphics and powerful transitions.',
    },
    {
      title: 'Gaming Montage',
      category: 'YouTube Content',
      desc: 'Fast cuts, sound sync, insane effects and high-energy editing.',
    },
    {
      title: 'Travel Film',
      category: 'Cinematic Video',
      desc: 'Drone shots, color grading and emotional storytelling visuals.',
    },
    {
      title: 'Fashion Campaign',
      category: 'Promo Edit',
      desc: 'Modern aesthetic editing for luxury brands and fashion creators.',
    },
    {
      title: 'Music Video',
      category: 'Artist Visuals',
      desc: 'Dark visuals, flash transitions and heavy cinematic treatment.',
    },
    {
      title: 'Documentary Edit',
      category: 'Storytelling',
      desc: 'Professional editing with motion titles and immersive sound design.',
    },
  ]

  return (
    <div className="bg-black text-white overflow-x-hidden scroll-smooth relative">
      <motion.div
        className="hidden md:block fixed top-0 left-0 w-8 h-8 rounded-full border border-pink-500 pointer-events-none z-[999] mix-blend-screen"
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      />

      <motion.div
        className="hidden md:block fixed top-0 left-0 w-32 h-32 rounded-full bg-pink-500/10 blur-3xl pointer-events-none z-[998]"
        animate={{
          x: mousePosition.x - 64,
          y: mousePosition.y - 64,
        }}
        transition={{ type: 'spring', stiffness: 100, damping: 30 }}
      />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`line-${i}`}
            className="absolute h-px bg-gradient-to-r from-transparent via-pink-500/20 to-transparent w-full"
            style={{ top: `${i * 12}%` }}
            animate={{
              x: ['-100%', '100%'],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 12 + i * 0.5,
              repeat: Infinity,
              ease: 'linear',
              delay: i * 0.5
            }}
          />
        ))}
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-pink-500 rounded-full opacity-20"
            initial={{
              x: Math.random() * 1600,
              y: Math.random() * 1200,
            }}
            animate={{
              y: [null, -100, 100, -50],
              x: [null, 50, -50, 20],
              opacity: [0.1, 0.5, 0.2],
              scale: [1, 1.8, 1],
            }}
            transition={{
              duration: 8 + i,
              repeat: Infinity,
              ease: 'easeInOut',
              repeatType: 'mirror',
            }}
          />
        ))}
      </div>
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(255,0,100,0.18),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(0,150,255,0.18),transparent_40%)] pointer-events-none" />

      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-30">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`blob-${i}`}
            className="absolute rounded-full blur-3xl"
            style={{
              width: `${120 + i * 8}px`,
              height: `${120 + i * 8}px`,
              background: i % 2 === 0 ? 'rgba(255,0,120,0.12)' : 'rgba(0,180,255,0.12)',
              left: `${(i * 7) % 100}%`,
              top: `${(i * 9) % 100}%`,
            }}
            animate={{
              x: [0, 80, -60, 0],
              y: [0, -60, 50, 0],
              scale: [1, 1.2, 0.9, 1],
            }}
            transition={{
              duration: 12 + i,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 origin-left w-full h-1 bg-gradient-to-r from-pink-500 via-red-500 to-cyan-400 z-50"
        animate={{
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
        }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <div className="fixed inset-0 pointer-events-none overflow-hidden z-[1] hidden lg:block">
        {floatingIcons.map((Icon, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-500/10"
            initial={{
              x: 100 + i * 250,
              y: 200 + i * 120,
              rotate: 0,
            }}
            animate={{
              y: [0, -80, 0],
              rotate: [0, 180, 360],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 18 + i * 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <Icon size={60 + i * 6} />
          </motion.div>
        ))}
      </div>

      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="fixed top-0 left-0 w-full z-40 border-b border-white/10 backdrop-blur-2xl bg-black/40"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl md:text-4xl font-black uppercase tracking-[0.35em]"
          >
            <span className="text-white">Fire</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-red-500 to-cyan-400">folio</span>
          </motion.h1>

          <nav className="hidden md:flex items-center gap-8 text-sm uppercase tracking-[0.2em] text-white/70">
            <a href="#about" className="hover:text-pink-500 transition hover:scale-110 relative after:absolute after:left-0 after:-bottom-2 after:w-0 after:h-[2px] after:bg-pink-500 hover:after:w-full after:transition-all">About</a>
            <a href="#projects" className="hover:text-pink-500 transition hover:scale-110 relative after:absolute after:left-0 after:-bottom-2 after:w-0 after:h-[2px] after:bg-pink-500 hover:after:w-full after:transition-all">Projects</a>
            <a href="#reviews" className="hover:text-pink-500 transition hover:scale-110 relative after:absolute after:left-0 after:-bottom-2 after:w-0 after:h-[2px] after:bg-pink-500 hover:after:w-full after:transition-all">Reviews</a>
            <a href="#contact" className="hover:text-pink-500 transition hover:scale-110 relative after:absolute after:left-0 after:-bottom-2 after:w-0 after:h-[2px] after:bg-pink-500 hover:after:w-full after:transition-all">Contact</a>
          </nav>
        </div>
      </motion.header>

      <section className="relative min-h-screen flex items-center justify-center px-6 pt-32">
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-20 left-10 w-[500px] h-[500px] bg-pink-600/20 blur-[140px] rounded-full"
        />

        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/20 blur-[140px] rounded-full"
        />

        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 hidden md:block"
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="flex flex-col items-center gap-2 text-white/40 uppercase tracking-[0.3em] text-xs">
            Scroll Down
            <div className="w-[2px] h-16 bg-gradient-to-b from-pink-500 to-transparent" />
          </div>
        </motion.div>

        <div className="relative z-10 text-center max-w-6xl mx-auto">
          <motion.div
            className="absolute -top-20 left-1/2 -translate-x-1/2 w-[300px] h-[300px] rounded-full border border-pink-500/20"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            className="absolute -top-10 left-1/2 -translate-x-1/2 w-[200px] h-[200px] rounded-full border border-cyan-500/20"
            animate={{ rotate: -360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          />
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="uppercase tracking-[0.5em] text-pink-500 text-sm mb-6"
          >
            Premium Video Editor & Motion Designer
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-5xl md:text-8xl font-black uppercase leading-none"
          >
            <motion.span
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="block"
            >
              Editing That Makes
            </motion.span>
            <motion.span
              animate={{
                textShadow: [
                  '0px 0px 20px rgba(255,0,100,0.3)',
                  '0px 0px 50px rgba(255,0,100,0.8)',
                  '0px 0px 20px rgba(255,0,100,0.3)'
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-red-500 to-cyan-400 animate-pulse"
            >
              Clients Go Crazy
            </motion.span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8 text-lg md:text-2xl text-white/60 max-w-3xl mx-auto leading-8"
          >
            Viral edits, luxury visuals, motion graphics, cinematic transitions and insane storytelling that instantly grabs attention.
          </motion.p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {premiumTags.map((tag, i) => (
              <div
                key={tag}
                className="px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl text-xs md:text-sm uppercase tracking-[0.2em] text-white/70 shadow-[0_0_20px_rgba(255,255,255,0.04)]"
              >
                {tag}
              </div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-12 flex flex-wrap justify-center gap-5"
          >
            <a href="#projects" className="group px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-600 to-red-500 font-bold text-lg shadow-[0_0_50px_rgba(255,0,100,0.4)] hover:scale-110 transition-all flex items-center gap-3 relative overflow-hidden before:absolute before:inset-0 before:bg-white/10 before:translate-x-[-100%] hover:before:translate-x-[100%] before:transition-transform before:duration-700">
              View Projects <ArrowRight className="group-hover:translate-x-1 transition" />
            </a>

            <a href="#contact" className="px-8 py-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl font-bold text-lg hover:bg-white/10 hover:scale-110 transition-all flex items-center gap-3">
              <Mail size={20} /> Hire Me
            </a>
          </motion.div>
        </div>
      </section>

      <section id="about" className="px-6 md:px-20 py-24 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div whileInView={{ opacity: [0, 1], y: [60, 0] }} transition={{ duration: 0.8 }}>
            <p className="uppercase tracking-[0.4em] text-pink-500 mb-4">About Me</p>
            <h3 className="text-4xl md:text-6xl font-black leading-tight mb-6">
              I Turn Raw Footage Into Cinematic Experiences
            </h3>
            <p className="text-white/60 text-lg leading-8">
              I create visually powerful edits for creators, brands and businesses. Every project is designed to feel premium, emotional and unforgettable.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-6">
            {['150+ Projects', '98% Satisfaction', '24/7 Support', '5 Star Reviews'].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.08, rotate: 1 }}
                whileInView={{ opacity: [0, 1], y: [40, 0] }}
                transition={{ delay: i * 0.1 }}
                className="rounded-[30px] border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-[0_0_40px_rgba(255,255,255,0.03)]"
              >
                <h4 className="text-3xl font-black text-pink-500">{item.split(' ')[0]}</h4>
                <p className="text-white/60 mt-2">{item.replace(item.split(' ')[0], '')}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="px-6 md:px-20 py-24 max-w-7xl mx-auto">
        <p className="uppercase tracking-[0.4em] text-pink-500 mb-4">Projects</p>
        <h3 className="text-4xl md:text-6xl font-black mb-14">My Work</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -15, scale: 1.03 }}
              whileInView={{ opacity: [0, 1], y: [50, 0] }}
              transition={{ delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-[35px] border border-white/10 bg-white/5 hover:bg-white/[0.07] backdrop-blur-2xl p-8 min-h-[340px] shadow-[0_20px_80px_rgba(255,0,100,0.08)] hover:shadow-[0_30px_120px_rgba(255,0,100,0.18)] before:absolute before:inset-0 before:bg-gradient-to-r before:from-pink-500/0 before:via-white/10 before:to-cyan-500/0 before:translate-x-[-100%] hover:before:translate-x-[100%] before:transition-transform before:duration-1000"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition duration-500" />
              <motion.div
                whileHover={{ y: -4 }}
                className="relative z-10 flex flex-col justify-between h-full"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-white/40 text-sm">0{i + 1}</span>
                    <Play className="text-pink-500" />
                  </div>
                  <h4 className="text-3xl font-black mb-3 group-hover:text-pink-400 transition-colors duration-500">{project.title}</h4>
                  <p className="text-pink-400 text-sm uppercase tracking-[0.2em]">{project.category}</p>
                </div>

                <div>
                  <p className="text-white/60 leading-7 mt-6">{project.desc}</p>
                  <motion.button
                    whileHover={{ scale: 1.08, boxShadow: '0 0 40px rgba(255,0,100,0.5)' }}
                    whileTap={{ scale: 0.95 }}
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="mt-8 w-full rounded-2xl bg-gradient-to-r from-pink-600/80 to-red-500/80 py-4 font-bold hover:scale-105 transition-all"
                  >
                    View Project
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="px-6 md:px-20 py-10 max-w-7xl mx-auto">
        <motion.div
          whileInView={{ opacity: [0, 1], scale: [0.9, 1] }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {[
            'Ultra Fast Delivery',
            'Unlimited Revisions',
            'Premium Motion Design',
            'Cinematic Quality'
          ].map((feature, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10, scale: 1.05 }}
              animate={{ boxShadow: ['0 0 0px rgba(255,0,100,0)', '0 0 40px rgba(255,0,100,0.2)', '0 0 0px rgba(255,0,100,0)'] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}
              className="rounded-[30px] border border-white/10 bg-white/5 backdrop-blur-xl p-6 text-center"
            >
              <Sparkles className="mx-auto text-pink-500 mb-4" />
              <p className="font-bold text-lg">{feature}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section id="reviews" className="px-6 md:px-20 py-24 max-w-7xl mx-auto">
        <div className="flex items-center justify-between flex-wrap gap-6 mb-14">
          <div>
            <p className="uppercase tracking-[0.4em] text-pink-500 mb-4">Reviews</p>
            <h3 className="text-4xl md:text-6xl font-black">Client Love</h3>
          </div>

          <div className="rounded-[30px] border border-pink-500/20 bg-pink-500/10 px-8 py-5 backdrop-blur-xl shadow-[0_0_40px_rgba(255,0,100,0.15)]">
            <p className="text-white/50 uppercase tracking-[0.2em] text-xs mb-2">Average Rating</p>
            <div className="flex items-center gap-3">
              <span className="text-5xl font-black text-pink-500">5.0</span>
              <div className="flex gap-1 text-yellow-400">
                {[...Array(5)].map((_, idx) => <Star key={idx} fill="currentColor" size={20} />)}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            'Absolutely insane quality. My brand looked 10x bigger.',
            'The editing style is on another level. Perfect work.',
            'Best editor I have ever worked with. Fast and creative.'
          ].map((review, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, rotate: -1 }}
              whileInView={{ opacity: [0, 1], y: [40, 0] }}
              transition={{ delay: i * 0.1 }}
              className="rounded-[35px] border border-white/10 bg-white/5 backdrop-blur-2xl p-8 shadow-[0_10px_60px_rgba(255,255,255,0.04)] hover:shadow-[0_20px_80px_rgba(255,0,100,0.12)] transition-all duration-500"
            >
              <div className="flex gap-1 text-yellow-400 mb-5">
                {[...Array(5)].map((_, idx) => <Star key={idx} fill="currentColor" size={18} />)}
              </div>
              <p className="text-white/70 text-lg leading-8">“{review}”</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="px-6 md:px-20 py-10 max-w-7xl mx-auto">
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          {['Motion', 'Editing', 'Visual FX', 'Cinematic'].map((word, i) => (
            <motion.div
              key={word}
              className="rounded-[30px] border border-white/10 bg-white/5 backdrop-blur-xl p-6 text-center overflow-hidden relative"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-cyan-500/20"
                animate={{
                  x: ['-100%', '100%']
                }}
                transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.3 }}
              />
              <p className="relative z-10 text-xl font-black uppercase tracking-[0.2em]">{word}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="px-6 md:px-20 py-24 max-w-7xl mx-auto">
        <div className="mb-10">
          <p className="uppercase tracking-[0.4em] text-pink-500 mb-4">Admin Panel</p>
          <h3 className="text-4xl md:text-6xl font-black mb-6">Manage Your Portfolio Easily</h3>
          <p className="text-white/60 max-w-3xl text-lg leading-8">
            This section gives you the feel of a premium dashboard where you can upload videos, edit projects, manage testimonials and handle client requests.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-16">
          {dashboardItems.map((item, i) => (
            <motion.div
              key={item.title}
              whileHover={{ y: -10, scale: 1.03 }}
              className="rounded-[35px] border border-white/10 bg-white/5 backdrop-blur-2xl p-8 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-cyan-500/10 opacity-0 hover:opacity-100 transition duration-500" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-pink-500 to-red-500 flex items-center justify-center text-2xl font-black mb-6">
                  0{i + 1}
                </div>
                <h4 className="text-2xl font-black mb-4">{item.title}</h4>
                <p className="text-white/60 leading-7">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="rounded-[40px] border border-white/10 bg-white/[0.03] backdrop-blur-2xl p-8 md:p-12 overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 via-transparent to-cyan-500/10" />
          <div className="relative z-10 flex flex-wrap justify-center gap-4 md:gap-6 text-center">
            {['After Effects', 'Premiere Pro', 'DaVinci Resolve', 'Cinema 4D', 'Photoshop'].map((tool) => (
              <div
                key={tool}
                className="px-6 py-4 rounded-2xl bg-black/30 border border-white/10 text-white/70 font-semibold tracking-[0.15em] uppercase hover:text-white hover:border-pink-500/40 transition-all"
              >
                {tool}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-6 md:px-20 py-24 max-w-7xl mx-auto">
        <motion.div
          whileInView={{ opacity: [0, 1], y: [50, 0] }}
          className="rounded-[40px] border border-white/10 bg-gradient-to-br from-pink-500/10 via-black/40 to-cyan-500/10 backdrop-blur-2xl p-10 md:p-16 text-center relative overflow-hidden shadow-[0_20px_100px_rgba(255,0,100,0.15)]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.08),transparent_60%)]" />

          <div className="relative z-10">
            <p className="uppercase tracking-[0.4em] text-pink-500 mb-4">Contact</p>
            <h3 className="text-4xl md:text-7xl font-black mb-6">Let's Build Something Legendary</h3>
            <p className="text-white/60 text-lg max-w-2xl mx-auto mb-10">
              Contact me for premium editing, cinematic visuals and creative projects.
            </p>

            <a
              href="mailto:riderzcycle@gmail.com?subject=Project%20Inquiry&body=Hey%20RiderzCycle,%20I%20want%20to%20work%20with%20you%20on%20a%20project."
              className="inline-flex flex-wrap justify-center items-center gap-3 px-6 md:px-8 py-5 rounded-2xl bg-gradient-to-r from-pink-600 to-red-500 font-bold text-base md:text-lg hover:scale-110 transition-all shadow-[0_0_50px_rgba(255,0,100,0.4)] break-all"
            >
              <Mail /> riderzcycle@gmail.com
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
