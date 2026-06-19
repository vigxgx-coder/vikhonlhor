import Image from "next/image";
import Link from "next/link";

export default function PortfolioPage() {
  return (
    <main className="bg-[#1f242d] min-h-screen text-white select-none">
      
      <header className="fixed top-0 left-0 py-5 px-[10%] w-full bg-transparent flex justify-between items-center z-50">
        <Link href="#" className="text-3xl font-bold logo text-white">Portfolio.</Link>
        <nav className="text-lg font-medium">
          <ul className="flex space-x-8">
            <li><Link href="/" className="text-white hover:text-[#0ef] transition-all duration-300">Home</Link></li>
            <li><Link href="/about" className="text-white hover:text-[#0ef] transition-all duration-300">About</Link></li>
            <li><Link href="/skillss" className="text-white hover:text-[#0ef] transition-all duration-300">Skills</Link></li>
            <li><Link href="/portfolio" className="text-[#0ef] transition-all duration-300">Portfolio</Link></li>
            <li><Link href="/contact" className="text-white hover:text-[#0ef] transition-all duration-300">Contact</Link></li>
          </ul>
        </nav>
      </header>

      
      <section className="min-h-screen px-[10%] pt-32 pb-20">
        
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold">My Work</h3>
          <h1 className="text-4xl md:text-5xl font-bold tracking-wide mt-2">
            My <span className="text-[#0ef]">Portfolio</span>
          </h1>
        </div>

        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          
          <div className="bg-[#2b3240] rounded-lg overflow-hidden border-2 border-transparent hover:border-[#0ef] hover:shadow-[0_0_20px_#0ef] transition-all duration-300">
            <div className="relative w-full h-50">
              <Image 
               src="/img/homepf.png"
                alt="Project 1"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <h2 className="text-xl font-bold">Project One</h2>
              <p className="text-gray-300 mt-2 text-sm">
                xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
              </p>
              <Link href="#" className="text-[#0ef] inline-block mt-3 hover:underline">
                Learn more →
              </Link>
            </div>
          </div>

          
          <div className="bg-[#2b3240] rounded-lg overflow-hidden border-2 border-transparent hover:border-[#0ef] hover:shadow-[0_0_20px_#0ef] transition-all duration-300">
            <div className="relative w-full h-50">
              <Image 
                src="/img/homepf.png" 
                alt="Project 2"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <h2 className="text-xl font-bold">Project Two</h2>
              <p className="text-gray-300 mt-2 text-sm">
                xxxxxxxxxxxxxxxxxxxxxxxxxx
              </p>
              <Link href="#" className="text-[#0ef] inline-block mt-3 hover:underline">
                Learn more →
              </Link>
            </div>
          </div>

          
          <div className="bg-[#2b3240] rounded-lg overflow-hidden border-2 border-transparent hover:border-[#0ef] hover:shadow-[0_0_20px_#0ef] transition-all duration-300">
            <div className="relative w-full h-50">
              <Image 
                src="/img/homepf.png" 
                alt="Project 3"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <h2 className="text-xl font-bold">Project Three</h2>
              <p className="text-gray-300 mt-2 text-sm">
                XXXXXXXXXXXXXXXXXXXXXXXX
              </p>
              <Link href="#" className="text-[#0ef] inline-block mt-3 hover:underline">
                Learn more →
              </Link>
            </div>
          </div>

        </div>
      </section>
      
    </main>
  );
}