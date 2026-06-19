import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="bg-[#1f242d] min-h-screen text-white select-none">
      
      <header className="fixed top-0 left-0 py-5 px-[10%] w-full bg-transparent flex justify-between items-center z-50">
        <Link href="#" className="text-3xl font-bold logo text-white">Portfolio.</Link>
        <nav className="text-lg font-medium">
          <ul className="flex space-x-8">
            <li><Link href="/" className="text-white hover:text-[#0ef] transition-all duration-300">Home</Link></li>
            <li><Link href="/about" className="text-white hover:text-[#0ef] transition-all duration-300">About</Link></li>
            <li><Link href="/skillss" className="text-white hover:text-[#0ef] transition-all duration-300">Skills</Link></li>
            <li><Link href="/portfolio" className="text-white hover:text-[#0ef] transition-all duration-300">Portfolio</Link></li>
            <li><Link href="/contact" className="text-[#0ef] transition-all duration-300">Contact</Link></li>
          </ul>
        </nav>
      </header>

      
      <section className="min-h-screen px-[10%] pt-32 pb-20 flex flex-col items-center">
        
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold">Get In Touch</h3>
          <h1 className="text-4xl md:text-5xl font-bold tracking-wide mt-2">
            Contact <span className="text-[#0ef]">Me</span>
          </h1>
        </div>

        
        <form className="w-full max-w-150 space-y-5">
          
          <div>
            <label className="block text-gray-300 mb-2">Name</label>
            <input 
              type="text" 
              placeholder="Enter your name"
              className="w-full px-4 py-3 bg-[#2b3240] rounded-md border-2 border-transparent focus:border-[#0ef] focus:outline-none transition-all duration-300"
            />
          </div>

          
          <div>
            <label className="block text-gray-300 mb-2">Email</label>
            <input 
              type="email" 
              placeholder="Enter your email"
              className="w-full px-4 py-3 bg-[#2b3240] rounded-md border-2 border-transparent focus:border-[#0ef] focus:outline-none transition-all duration-300"
            />
          </div>

          
          <div>
            <label className="block text-gray-300 mb-2">Message</label>
            <textarea 
              placeholder="Write your message here"
              rows={5}
              className="w-full px-4 py-3 bg-[#2b3240] rounded-md border-2 border-transparent focus:border-[#0ef] focus:outline-none transition-all duration-300 resize-none"
            ></textarea>
          </div>

          
          <button 
            type="submit"
            className="w-full px-6 py-3 bg-transparent border-2 border-[#0ef] rounded-md text-[#0ef] hover:bg-[#0ef] hover:text-[#1f242d] hover:shadow-[0_0_20px_#0ef] transition-all duration-300 font-semibold"
          >
            Send Message
          </button>

        </form>

      </section>
      
    </main>
  );
}