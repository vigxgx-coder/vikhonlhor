import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    
    <main className="bg-[#1f242d] min-h-screen text-white select-none">
      
      <header className="fixed top-0 left-0 py-5 px-[10%] w-full bg-transparent flex justify-between items-center z-50">
        <Link href="#" className="text-3xl font-bold logo text-white">Portfolio.</Link>
        <nav className="text-lg font-medium">
          <ul className="flex space-x-8">
            <li><Link href="/" className="text-white hover:text-[#0ef] transition-all duration-300">Home</Link></li>
            <li><Link href="/about" className="text-[#0ef] transition-all duration-300">About</Link></li>
            <li><Link href="/skillss" className="text-white hover:text-[#0ef] transition-all duration-300">Skills</Link></li>
            <li><Link href="#" className="text-white hover:text-[#0ef] transition-all duration-300">Portfolio</Link></li>
            <li><Link href="#" className="text-white hover:text-[#0ef] transition-all duration-300">Contact</Link></li>
          </ul>
        </nav>
      </header>

      
      <section className="flex flex-col md:flex-row justify-between items-center min-h-screen px-[10%] pt-32 gap-10">

        
        <div className="relative w-70 h-70 md:w-100 md:h-100 shrink-0 rounded-full border-4 border-[#0ef] shadow-[0_0_25px_#0ef] overflow-hidden">
          <Image 
            src="/img/homepf.png" 
            alt="My Profile Picture"
            width={400}
            height={400}
            className="w-full h-full object-cover"
          />
        </div>

        
        <div className="max-w-150 space-y-4">
          <h3 className="text-3xl font-bold">About Me</h3>
          <h1 className="text-4xl md:text-5xl font-bold tracking-wide">
            Who is <span className="text-[#0ef]">Vilakone</span>?
          </h1>
          <p className="text-base text-gray-300 leading-relaxed">
            Hello, my name is Vilakone. I am a student currently diving into frontend development. I love experimenting with code to build beautiful websites and am always eager to learn new technologies.
          </p>

          
          <div className="space-y-2 pt-2">
            <p className="text-gray-300">
              <span className="text-[#0ef] font-semibold">Education:</span> Computer Engineering Student
            </p>
            <p className="text-gray-300">
              <span className="text-[#0ef] font-semibold">Location:</span> Vientiane, Laos
            </p>
            <p className="text-gray-300">
              <span className="text-[#0ef] font-semibold">Interest:</span> Web Development, UI/UX Design
            </p>
          </div>

          
          <Link 
            href="#" 
            className="inline-block mt-4 px-6 py-3 bg-transparent border-2 border-[#0ef] rounded-md text-[#0ef] hover:bg-[#0ef] hover:text-[#1f242d] hover:shadow-[0_0_20px_#0ef] transition-all duration-300"
          >
            Download CV
          </Link>
        </div>

      </section>
      
    </main>
  );
}