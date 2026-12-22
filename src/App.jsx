
function App() {
  return (
    <div className="min-h-screen bg-[#080B16] text-white">


      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-emerald-500/10 bg-[#080B16]/95 px-6 py-5 backdrop-blur-lg md:px-16">

        <div className="flex items-center justify-between">

          {/* Logo */}
          <a href="#home" className="text-2xl font-extrabold text-emerald-400">
            Sumayya<span className="text-teal-400">.</span>
          </a>

          {/* Navigation Links */}
          <div className="hidden items-center gap-8 md:flex">

            {[
              "Home",
              "About",
              "Skills",
              "Projects",
              "Contact",
            ].map((item) => (

              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="font-medium text-gray-300 transition duration-300 hover:text-emerald-400"
              >
                {item}
              </a>

            ))}

          </div>

          {/* Hire Me Button */}
          <a
            href="#contact"
            className="hidden rounded-full bg-emerald-500 px-6 py-2.5 font-semibold text-black transition hover:bg-teal-400 md:block"
          >
            Hire Me
          </a>

          {/* Mobile Menu */}
          <details className="relative md:hidden">

            <summary className="cursor-pointer list-none rounded-lg border border-emerald-500/30 px-4 py-2 text-emerald-400">
              ☰ Menu
            </summary>

            <div className="absolute right-0 top-14 z-50 flex w-48 flex-col gap-4 rounded-xl border border-emerald-500/20 bg-[#11182B] p-5 shadow-xl">

              <a href="#home" className="text-gray-300 hover:text-emerald-400">Home</a>
              <a href="#about" className="text-gray-300 hover:text-emerald-400">About</a>
              <a href="#skills" className="text-gray-300 hover:text-emerald-400">Skills</a>
              <a href="#projects" className="text-gray-300 hover:text-emerald-400">Projects</a>
              <a href="#contact" className="text-gray-300 hover:text-emerald-400">Contact</a>

              <a href="#contact" className="font-semibold text-emerald-400">
                Hire Me →
              </a>

            </div>

          </details>

        </div>
      </nav>



      {/* Home Section */}
      <section
        id="home"
        className="flex min-h-screen items-center px-6 py-20"
      >
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-2">

          {/* Left Side - Introduction */}
          <div className="text-center md:text-left">

            <p className="mb-4 text-lg font-medium text-emerald-400">
              Hello, I'm
            </p>

            <h1 className="text-5xl font-extrabold leading-tight md:text-6xl">
              Sumayya
              <span className="block text-emerald-400">
                Nousheen
              </span>
            </h1>

            <h2 className="mt-5 text-xl font-semibold text-gray-300 md:text-2xl">
              Frontend Developer | React.js Developer
            </h2>

            <p className="mt-6 max-w-lg leading-8 text-gray-400">
              I build modern, responsive and user-friendly web applications
              using React.js, JavaScript and modern frontend technologies.
              I love creating beautiful digital experiences.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">

              <a
                href="#projects"
                className="rounded-full bg-emerald-500 px-8 py-3 font-semibold text-black transition hover:bg-teal-400"
              >
                View My Work
              </a>

              <a
                href="#contact"
                className="rounded-full border border-emerald-400 px-8 py-3 font-semibold transition hover:bg-emerald-500 hover:text-black"
              >
                Contact Me
              </a>

            </div>

            <p className="mt-8 text-sm text-gray-500">
              Passionate about creating beautiful web experiences.
            </p>

          </div>

          {/* Right Side - Developer Image */}
          <div className="flex justify-center">

            <img
              src="https://images.openai.com/static-rsc-4/5YA59nMqzYNRh9Eeg4czH9fwov-4cWQP1XIZZXnPPxDGmLkiC_FxAzBX3zjLM7RhyODb8HBSV42cGmJo3JAXjWS-5nhiTFyJvmFI-M63hfUeXZoG1z4QE8S0zrCa6j0-yPKzq_f1hRrYbfKe7NQJP656lw2QOuUaK-MeapzLKWU4IzTkjKO197k9e3L29wfT?purpose=fullsize"
              alt="Developer working on laptop"
              className="w-full max-w-sm rounded-3xl border border-emerald-500/30 shadow-2xl shadow-emerald-500/20"
            />

          </div>

        </div>
      </section>



      {/* About Section */}
      <section id="about" className="bg-[#0D1222] px-6 py-24 md:px-16">

        <div className="mx-auto max-w-6xl">

          <p className="mb-3 text-center font-semibold tracking-widest text-emerald-400">
            GET TO KNOW ME
          </p>

          <h2 className="mb-16 text-center text-4xl font-bold md:text-5xl">
            About <span className="text-emerald-400">Me</span>
          </h2>

          <div className="grid items-center gap-12 md:grid-cols-2">

            {/* Left Side */}
            <div>
              <h3 className="mb-6 text-3xl font-bold">
                I'm Sumayya <span className="text-emerald-400">Nousheen</span>
              </h3>

              <p className="leading-8 text-gray-400">
                I have completed my Master's degree in Mathematics
                and Full Stack Development training from WsCube Tech.
                I am passionate about frontend development and enjoy
                building modern, responsive and user-friendly websites.
                I have hands-on experience with HTML, CSS, JavaScript
                and React.js. I am continuously learning and looking
                for an opportunity to start my career as a Frontend Developer.
              </p>

              <p className="mt-5 leading-8 text-gray-400">
                My goal is to create meaningful digital experiences
                through clean code, creative designs and continuous learning.
              </p>
            </div>

            {/* Right Side - Information Cards */}
            <div className="grid gap-5 sm:grid-cols-2">

              <div className="rounded-2xl border border-emerald-500/20 bg-[#11182B] p-6 transition hover:-translate-y-2 hover:border-emerald-400">
                <p className="mb-3 text-3xl">🎓</p>
                <p className="text-sm text-emerald-400">Education</p>
                <h4 className="mt-2 font-semibold">Master's in Mathematics</h4>
              </div>

              <div className="rounded-2xl border border-emerald-500/20 bg-[#11182B] p-6 transition hover:-translate-y-2 hover:border-emerald-400">
                <p className="mb-3 text-3xl">💻</p>
                <p className="text-sm text-emerald-400">Training</p>
                <h4 className="mt-2 font-semibold">Full Stack Development</h4>
              </div>

              <div className="rounded-2xl border border-emerald-500/20 bg-[#11182B] p-6 transition hover:-translate-y-2 hover:border-emerald-400">
                <p className="mb-3 text-3xl">📍</p>
                <p className="text-sm text-emerald-400">Location</p>
                <h4 className="mt-2 font-semibold">Gulbarga, Karnataka</h4>
              </div>

              <div className="rounded-2xl border border-emerald-500/20 bg-[#11182B] p-6 transition hover:-translate-y-2 hover:border-emerald-400">
                <p className="mb-3 text-3xl">🚀</p>
                <p className="text-sm text-emerald-400">Career Goal</p>
                <h4 className="mt-2 font-semibold">Frontend Developer</h4>
              </div>

            </div>

          </div>
        </div>
      </section>



      {/* Skills Section */}
      <section id="skills" className="bg-[#080B16] px-6 py-24 md:px-16">

        <div className="mx-auto max-w-6xl">

          <p className="mb-3 text-center font-semibold tracking-widest text-emerald-400">
            MY EXPERTISE
          </p>

          <h2 className="mb-4 text-center text-4xl font-bold md:text-5xl">
            My <span className="text-emerald-400">Skills</span>
          </h2>

          <p className="mb-14 text-center text-gray-400">
            Technologies and tools I use to build modern websites.
          </p>

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4">

            {[
              { name: "HTML5", icon: "🌐", category: "Frontend" },
              { name: "CSS3", icon: "🎨", category: "Frontend" },
              { name: "JavaScript", icon: "⚡", category: "Frontend" },
              { name: "React.js", icon: "⚛️", category: "Frontend" },
              { name: "Next.js", icon: "▲", category: "Frontend" },
              { name: "Tailwind CSS", icon: "💨", category: "Frontend" },
              { name: "Bootstrap", icon: "🅱️", category: "Frontend" },
              { name: "Git & GitHub", icon: "🐙", category: "Tools" },
              { name: "Basic Python", icon: "🐍", category: "Programming" },
              { name: "Node.js", icon: "🟢", category: "Backend" },
              { name: "Express.js", icon: "🚀", category: "Backend" },
              { name: "MongoDB", icon: "🍃", category: "Database" },
            ].map((skill) => (

              <div
                key={skill.name}
                className="group rounded-2xl border border-emerald-500/20 bg-[#11182B] p-6 text-center transition duration-300 hover:-translate-y-2 hover:border-emerald-400 hover:shadow-lg hover:shadow-emerald-500/10"
              >

                <div className="mb-4 text-4xl transition duration-300 group-hover:scale-125">
                  {skill.icon}
                </div>

                <h3 className="font-bold text-gray-200 transition group-hover:text-emerald-400">
                  {skill.name}
                </h3>

                <p className="mt-2 text-xs text-gray-500">
                  {skill.category}
                </p>

              </div>

            ))}

          </div>
        </div>
      </section>


      {/* Projects Section */}
      <section id="projects" className="bg-[#0D1222] px-6 py-24 md:px-16">

        <div className="mx-auto max-w-6xl">

          <p className="mb-3 text-center font-semibold tracking-widest text-emerald-400">
            MY WORK
          </p>

          <h2 className="mb-4 text-center text-4xl font-bold md:text-5xl">
            My <span className="text-emerald-400">Projects</span>
          </h2>

          <p className="mb-14 text-center text-gray-400">
            Some projects I have built using modern web technologies.
          </p>

          <div className="grid gap-8 md:grid-cols-2">

            {/* Project 1 */}
            <div className="group rounded-2xl border border-emerald-500/20 bg-[#11182B] p-8 transition duration-300 hover:-translate-y-2 hover:border-emerald-400 hover:shadow-xl hover:shadow-emerald-500/10">

              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-500/10 text-3xl">
                🤖
              </div>

              <h3 className="mb-4 text-2xl font-bold text-emerald-400">
                AI Question & Answer Generator
              </h3>

              <p className="mb-6 leading-7 text-gray-400">
                An AI-powered application that allows users to upload PDF
                documents and ask questions to get relevant answers using AI.
              </p>

              <p className="mb-7 text-sm leading-6 text-gray-300">
                React.js • Node.js • Express.js • Tailwind CSS • AI
              </p>

              <a
                href="https://github.com/sumayya-nousheen/Question-and-Answer-Generator"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-emerald-400 hover:text-teal-400"
              >
                View on GitHub →
              </a>

            </div>

            {/* Project 2 */}
            <div className="group rounded-2xl border border-emerald-500/20 bg-[#11182B] p-8 transition duration-300 hover:-translate-y-2 hover:border-emerald-400 hover:shadow-xl hover:shadow-emerald-500/10">

              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-500/10 text-3xl">
                🛋️
              </div>

              <h3 className="mb-4 text-2xl font-bold text-emerald-400">
                Furniture E-commerce Website
              </h3>

              <p className="mb-6 leading-7 text-gray-400">
                A furniture shopping website with product browsing,
                shopping cart, wishlist and order-related features.
              </p>

              <p className="mb-7 text-sm leading-6 text-gray-300">
                React.js • JavaScript • Tailwind CSS • Redux
              </p>

              <a
                href="https://github.com/sumayya-nousheen/furniture-ecommerce-project"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-emerald-400 hover:text-teal-400"
              >
                View on GitHub →
              </a>

            </div>

            {/* Project 3 */}
            <div className="group rounded-2xl border border-emerald-500/20 bg-[#11182B] p-8 transition duration-300 hover:-translate-y-2 hover:border-emerald-400 hover:shadow-xl hover:shadow-emerald-500/10">

              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-500/10 text-3xl">
                📊
              </div>

              <h3 className="mb-4 text-2xl font-bold text-emerald-400">
                Furniture Admin Dashboard
              </h3>

              <p className="mb-6 leading-7 text-gray-400">
                An admin panel designed to manage furniture products,
                orders and store-related operations.
              </p>

              <p className="mb-7 text-sm leading-6 text-gray-300">
                React.js • Vite • JavaScript • Tailwind CSS
              </p>

              <a
                href="https://github.com/sumayya-nousheen/furniture-ecommerce-admin"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-emerald-400 hover:text-teal-400"
              >
                View on GitHub →
              </a>

            </div>

            {/* Project 4 */}
            <div className="group rounded-2xl border border-emerald-500/20 bg-[#11182B] p-8 transition duration-300 hover:-translate-y-2 hover:border-emerald-400 hover:shadow-xl hover:shadow-emerald-500/10">

              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-500/10 text-3xl">
                💪
              </div>

              <h3 className="mb-4 text-2xl font-bold text-emerald-400">
                FitZone-GMY
              </h3>

              <p className="mb-6 leading-7 text-gray-400">
                A gym and fitness website project focused on presenting
                fitness services and creating a responsive user interface.
              </p>

              <p className="mb-7 text-sm leading-6 text-gray-300">
                HTML • CSS • JavaScript
              </p>

              <a
                href="https://github.com/sumayya-nousheen/FitZone-GMY"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-emerald-400 hover:text-teal-400"
              >
                View on GitHub →
              </a>

            </div>

          </div>
        </div>
      </section>


      {/* Contact Section */}
      <section id="contact" className="bg-[#080B16] px-6 py-24 md:px-16">

        <div className="mx-auto max-w-5xl">

          <p className="mb-3 text-center font-semibold tracking-widest text-emerald-400">
            GET IN TOUCH
          </p>

          <h2 className="mb-5 text-center text-4xl font-bold md:text-5xl">
            Contact <span className="text-emerald-400">Me</span>
          </h2>

          <p className="mx-auto mb-12 max-w-2xl text-center leading-7 text-gray-400">
            I'm currently looking for opportunities as a Frontend Developer.
            Feel free to connect with me.
          </p>

          <div className="grid gap-6 md:grid-cols-3">

            {/* Email */}
            <a
              href="mailto:sumayyanousheen2066961@gmail.com"
              className="rounded-2xl border border-emerald-500/20 bg-[#11182B] p-8 text-center transition hover:-translate-y-2 hover:border-emerald-400"
            >
              <div className="mb-4 text-4xl">📧</div>
              <h3 className="mb-2 text-xl font-bold text-emerald-400">
                Email
              </h3>
              <p className="break-all text-sm text-gray-400">
                sumayyanousheen2066961@gmail.com
              </p>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/sumayya-nousheen"
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-emerald-500/20 bg-[#11182B] p-8 text-center transition hover:-translate-y-2 hover:border-emerald-400"
            >
              <div className="mb-4 text-4xl">🐙</div>
              <h3 className="mb-2 text-xl font-bold text-emerald-400">
                GitHub
              </h3>
              <p className="text-sm text-gray-400">
                View My Repositories
              </p>
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com/in/sumayya-nousheen-59003634a"
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-emerald-500/20 bg-[#11182B] p-8 text-center transition hover:-translate-y-2 hover:border-emerald-400"
            >
              <div className="mb-4 text-4xl">💼</div>
              <h3 className="mb-2 text-xl font-bold text-emerald-400">
                LinkedIn
              </h3>
              <p className="text-sm text-gray-400">
                Connect With Me
              </p>
            </a>

          </div>

        </div>
      </section>




      {/* Footer */}
      <footer className="border-t border-emerald-500/20 bg-[#0D1222] px-6 py-8">

        <div className="mx-auto max-w-6xl text-center">

          <h2 className="mb-3 text-2xl font-bold">
            Sumayya <span className="text-emerald-400">Nousheen</span>
          </h2>

          <p className="mb-5 text-gray-400">
            Frontend Developer | React.js Developer
          </p>

          <div className="mb-6 flex justify-center gap-6 text-sm">
            <a href="#home" className="text-gray-400 transition hover:text-emerald-400">
              Home
            </a>
            <a href="#about" className="text-gray-400 transition hover:text-emerald-400">
              About
            </a>
            <a href="#skills" className="text-gray-400 transition hover:text-emerald-400">
              Skills
            </a>
            <a href="#projects" className="text-gray-400 transition hover:text-emerald-400">
              Projects
            </a>
            <a href="#contact" className="text-gray-400 transition hover:text-emerald-400">
              Contact
            </a>
          </div>

          <div className="border-t border-gray-700 pt-5">
            <p className="text-sm text-gray-500">
              © 2026 Sumayya Nousheen. All Rights Reserved.
            </p>
          </div>

        </div>
      </footer>


    </div>
  )
}

export default App
