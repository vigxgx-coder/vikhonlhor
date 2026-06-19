import Image from "next/image";
import Link from "next/link";
import 'boxicons/css/boxicons.min.css';


export default function Home() {
  return (
    <main className="bg-[#1f242d] min-h-screen text-white select-none">
      
      <header className="fixed top-0 left-0 py-5 px-[10%] w-full bg-transparent flex justify-between items-center z-50">
        <Link href="#" className="text-3xl font-bold logo text-white">Portfolio.</Link>
        <nav className="text-lg font-medium">
          <ul className="flex space-x-8">
            <li><Link href="#" className="text-[#0ef] transition-all duration-300">Home</Link></li>
            <li><Link href="/about" className="text-white hover:text-[#0ef] transition-all duration-300">About</Link></li>
            <li><Link href="/skillss" className="text-white hover:text-[#0ef] transition-all duration-300">Skills</Link></li>
            <li><Link href="/portfolio" className="text-white hover:text-[#0ef] transition-all duration-300">Portfolio</Link></li>
            <li><Link href="/contact" className="text-white hover:text-[#0ef] transition-all duration-300">Contact</Link></li>
          </ul>
        </nav>
      </header>

    
      <section className="flex flex-col md:flex-row justify-between items-center min-h-screen px-[10%] pt-20 gap-10">
        
        
        <div className="max-w-150 space-y-4">
          <h3 className="text-3xl font-bold">Hello, It is Me</h3>
          <h1 className="text-5xl md:text-6xl font-bold tracking-wide">Vilakone Sorxayyavong</h1>
          <h3 className="text-3xl font-bold">
            And I am a <span className="text-[#0ef]">Frontend Developer Editor</span>
          </h3>
          <p className="text-base text-gray-300 leading-relaxed">
            You say you love rain but you open your umbrella. You say you love the sun but you find a shadow spot. 
            This is why I am afraid when you say you love me.
          </p>

          
          <div className="social-media pt-2">
            <ul className="flex space-x-5">
              <li>
                <Link href="https://web.facebook.com/vilakone.lao.9999" className="inline-flex justify-center items-center w-10 h-10 bg-transparent border-2 border-[#0ef] rounded-full text-xl text-[#0ef] hover:bg-[#0ef] hover:text-[#1f242d] hover:shadow-[0_0_20px_#0ef] transition-all duration-300">
                  <i className='bx bxl-facebook'></i>
                </Link>
              </li>
              <li>
                <Link href="#" className="inline-flex justify-center items-center w-10 h-10 bg-transparent border-2 border-[#0ef] rounded-full text-xl text-[#0ef] hover:bg-[#0ef] hover:text-[#1f242d] hover:shadow-[0_0_20px_#0ef] transition-all duration-300">
                  <i className='bx bxl-twitter'></i>
                </Link>
              </li>
              <li>
                <Link href="https://www.instagram.com/walkerkll_/" className="inline-flex justify-center items-center w-10 h-10 bg-transparent border-2 border-[#0ef] rounded-full text-xl text-[#0ef] hover:bg-[#0ef] hover:text-[#1f242d] hover:shadow-[0_0_20px_#0ef] transition-all duration-300">
                  <i className='bx bxl-instagram'></i>
                </Link>
              </li>
              <li>
                <Link href="#" className="inline-flex justify-center items-center w-10 h-10 bg-transparent border-2 border-[#0ef] rounded-full text-xl text-[#0ef] hover:bg-[#0ef] hover:text-[#1f242d] hover:shadow-[0_0_20px_#0ef] transition-all duration-300">
                  <i className='bx bxl-linkedin'></i>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        
        <div className="hom-img relative w-87.5 h-87.5 md:w-125 md:h-125 shrink-0 rounded-full border-4 border-[#0ef] shadow-[0_0_25px_#0ef] overflow-hidden">
          <Image 
            src="/img/homepf.png" 
            alt="My Profile Picture"
            width={400}       
            height={400}      
            className="w-full h-full object-cover"
            priority 
          />
        </div>

      </section>

    </main>
  );
}