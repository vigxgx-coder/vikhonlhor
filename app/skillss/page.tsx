import Link from "next/link";

export default function SkillsPage() {
  return (
    <main className="bg-[#1f242d] min-h-screen text-white select-none">
      
      <header className="fixed top-0 left-0 py-5 px-[10%] w-full bg-transparent flex justify-between items-center z-50">
        <Link href="#" className="text-3xl font-bold logo text-white">Portfolio.</Link>
        <nav className="text-lg font-medium">
          <ul className="flex space-x-8">
            <li><Link href="/" className="text-white hover:text-[#0ef] transition-all duration-300">Home</Link></li>
            <li><Link href="/about" className="text-white hover:text-[#0ef] transition-all duration-300">About</Link></li>
            <li><Link href="/skillss" className="text-[#0ef] transition-all duration-300">Skills</Link></li>
            <li><Link href="/portfolio" className="text-white hover:text-[#0ef] transition-all duration-300">Portfolio</Link></li>
            <li><Link href="/contact" className="text-white hover:text-[#0ef] transition-all duration-300">Contact</Link></li>
          </ul>
        </nav>
      </header>

      
      <section className="min-h-screen px-[10%] pt-32 pb-20">
        
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold">My Skills</h3>
          <h1 className="text-4xl md:text-5xl font-bold tracking-wide mt-2">
            What I Can <span className="text-[#0ef]">Do</span>
          </h1>
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          
          <div className="bg-[#2b3240] p-6 rounded-lg border-2 border-transparent hover:border-[#0ef] hover:shadow-[0_0_20px_#0ef] transition-all duration-300">
            <i className='bx bxl-html5 text-5xl text-[#0ef]'></i>
            <h2 className="text-2xl font-bold mt-4">HTML & CSS</h2>
            <p className="text-gray-300 mt-2">
              Create a website structure and design a beautiful layout using HTML and CSS
            </p>
          </div>

          
          <div className="bg-[#2b3240] p-6 rounded-lg border-2 border-transparent hover:border-[#0ef] hover:shadow-[0_0_20px_#0ef] transition-all duration-300">
            <i className='bx bxl-javascript text-5xl text-[#0ef]'></i>
            <h2 className="text-2xl font-bold mt-4">JavaScript</h2>
            <p className="text-gray-300 mt-2">
              Develop code to enable website user interaction
            </p>
          </div>

          
          <div className="bg-[#2b3240] p-6 rounded-lg border-2 border-transparent hover:border-[#0ef] hover:shadow-[0_0_20px_#0ef] transition-all duration-300">
            <i className='bx bxl-react text-5xl text-[#0ef]'></i>
            <h2 className="text-2xl font-bold mt-4">React / Next.js</h2>
            <p className="text-gray-300 mt-2">
              Develop modern web applications with React and Next.js
            </p>
          </div>

          
          <div className="bg-[#2b3240] p-6 rounded-lg border-2 border-transparent hover:border-[#0ef] hover:shadow-[0_0_20px_#0ef] transition-all duration-300">
            <i className='bx bxl-tailwind-css text-5xl text-[#0ef]'></i>
            <h2 className="text-2xl font-bold mt-4">Tailwind CSS</h2>
            <p className="text-gray-300 mt-2">
              Style websites quickly with utility classes
            </p>
          </div>

          
          <div className="bg-[#2b3240] p-6 rounded-lg border-2 border-transparent hover:border-[#0ef] hover:shadow-[0_0_20px_#0ef] transition-all duration-300">
            <i className='bx bxl-git text-5xl text-[#0ef]'></i>
            <h2 className="text-2xl font-bold mt-4">Git & GitHub</h2>
            <p className="text-gray-300 mt-2">
              Version control and team collaboration via Git
            </p>
          </div>

          
          <div className="bg-[#2b3240] p-6 rounded-lg border-2 border-transparent hover:border-[#0ef] hover:shadow-[0_0_20px_#0ef] transition-all duration-300">
            <i className='bx bxs-palette text-5xl text-[#0ef]'></i>
            <h2 className="text-2xl font-bold mt-4">UI/UX Design</h2>
            <p className="text-gray-300 mt-2">
              Design a website interface that is beautiful and easy to use.
            </p>
          </div>

        </div>
      </section>
      
    </main>
  );
}