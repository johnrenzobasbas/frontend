import Image from "next/image";

export default function App() {
  return (
    <div className="transition-all duration-300 ease-in-out w-screen h-screen bg-[#1A1A1A] text-white font-sans overflow-x-hidden overflow-y-auto">
      <nav className="transition-all duration-300 ease-in-out flex justify-end pr-10 gap-2 py-4 text-sm font-medium sticky top-0 w-full bg-[#1A1A1A] text-white border-b border-zinc-700">
        <a href="#home" className="transition-all duration-300 ease-in-out px-2 py-1 border border-zinc-300 rounded-lg hover:bg-white hover:text-black active:bg-white active:text-black transition-colors duration-200">Home</a>
        <a href="#about" className="transition-all duration-300 ease-in-out px-2 py-1 border border-zinc-400 rounded-lg hover:bg-white hover:text-black active:bg-white active:text-black transition-colors duration-200">About</a>
        <a href="#education" className="transition-all duration-300 ease-in-out px-2 py-1 border border-zinc-300 rounded-lg hover:bg-white hover:text-black active:bg-white active:text-black transition-colors duration-200">Education</a>
        <a href="#hobbies" className="transition-all duration-300 ease-in-out px-2 py-1 border border-zinc-300 rounded-lg hover:bg-white hover:text-black active:bg-white active:text-black transition-colors duration-200">Hobbies</a>
        <a href="#contact" className="transition-all duration-300 ease-in-out px-2 py-1 border border-zinc-300 rounded-lg hover:bg-white hover:text-black active:bg-white active:text-black transition-colors duration-200">Contact</a>
      </nav>

      <Home />
      <About />
      <Education />
      <Hobbies />
      <Contact />
    </div>
  );
}

function Home() {
  return (
    <section
      id="home"
      className="relative flex items-center justify-start w-screen h-screen bg-cover bg-center bg-no-repeat pl-20"
      style={{ backgroundImage: "url('/background.jpg')" }} // Replace with your image
    >
      {/* Optional overlay for text readability */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 transition-all duration-300 ease-in-out flex flex-col md:flex-row items-center md:justify-start gap-16 w-full">
        
        {/* Profile Image */}
        <div className="transition-all duration-300 ease-in-out w-72 h-72 border-4 border-white rounded-2xl overflow-hidden shadow-xl">
          <Image
            src="/pic5.jpg"
            alt="Profile"
            width={400}
            height={400}
            className="transition-all duration-300 ease-in-out w-full h-full object-cover"
          />
        </div>

        {/* Welcome Text */}
        <div className="transition-all duration-300 ease-in-out text-left max-w-md">
          <h1 className="transition-all duration-300 ease-in-out text-4xl font-bold mb-4">
            Welcome to my personal portfolio!
          </h1>
          <p className="transition-all duration-300 ease-in-out text-xl opacity-80">
            John Renzo M. Basbas
          </p>
        </div>

      </div>
    </section>
  );
}



function About() {
  return (
    <section id="about" className="transition-all duration-300 ease-in-out flex flex-col md:flex-row-reverse items-center justify-between gap-8 p-10 w-screen max-w-6xl mx-auto bg-[#1A1A1A] pt-32 h-screen">
      
      {/* Profile Image */}
      <div className="transition-all duration-300 ease-in-out w-72 h-72 border-4 border-zinc-800 rounded-2xl overflow-hidden shadow-xl ml-auto">
        <Image
          src="/pic2.jpg"
          alt="Profile"
          width={400}
          height={400}
          className="transition-all duration-300 ease-in-out w-full h-full object-cover"
        />
      </div>

      {/* About Text */}
      <div className="transition-all duration-300 ease-in-out text-left max-w-md mr-auto">
        <h2 className="transition-all duration-300 ease-in-out text-3xl font-bold mb-4">About Me</h2>
        <p className="transition-all duration-300 ease-in-out text-lg opacity-80">
          I am John Renzo M. Basbas, a 19-year-old BSIT second-year student at Naga College Foundation. I am interested in technology and I hope to become an IT Specialist in the future. I enjoy learning new things that can help me improve my skills. During my free time, I enjoy dancing and playing online games because they allow me to express myself, relax, and connect with others.
        </p>
      </div>
    </section>
  );
}


function Education() {
  return (
    <section
      id="education"
      className="relative transition-all duration-300 ease-in-out flex flex-col items-center justify-start p-10 w-screen h-screen pt-16 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/pic3.jpg')" }} // Background image
    >
      {/* Optional dark overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Section Title */}
      <h2 className="relative z-10 text-3xl font-bold mb-6 text-center">Education Background</h2>

      {/* Education List */}
      <ul className="relative z-10 flex flex-col gap-6 text-lg opacity-80 text-center">
        
        {/* Tertiary */}
        <li>
          <h3 className="text-2xl font-semibold mb-1">Tertiary Education</h3>
          <p>Naga College Foundation (NCF)</p>
          <p>Bachelor of Science in Information Technology (BSIT) – Second Year Student</p>
          <p>S/Y 2024 – Present</p>
        </li>

        {/* Secondary */}
        <li>
          <h3 className="text-2xl font-semibold mb-1">Secondary Education</h3>
          <p>Quipayo National High School</p>
          <p>Senior High School – Strand: Computer Systems Servicing (CSS)</p>
          <p>S/Y 2023 – 2024</p>
        </li>

        {/* Primary */}
        <li>
          <h3 className="text-2xl font-semibold mb-1">Primary Education</h3>
          <p>Bombon Central School</p>
          <p>S/Y 2012 – 2018</p>
        </li>

      </ul>
    </section>
  );
}





function Hobbies() {
  return (
    <section
      id="hobbies"
      className="transition-all duration-300 ease-in-out flex flex-col items-center justify-start w-screen h-screen bg-[#1A1A1A] pt-16"
    >
      <h2 className="transition-all duration-300 ease-in-out text-3xl font-bold mb-6 text-center">Hobbies</h2>
      <p className="transition-all duration-300 ease-in-out text-lg opacity-80 text-center mb-10">
        Here are some of my favorite hobbies and interests.
      </p>

      {/* Image Frames */}
      <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-6xl px-10 gap-10">
        
        {/* Hobby 1 */}
        <div className="flex flex-col items-center">
          <div className="w-48 h-48 border-4 border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/pic8.jpg"
              alt="Playing Volleyball"
              width={200}
              height={200}
              className="w-full h-full object-cover"
            />
          </div>
          <p className="mt-3 text-lg opacity-80 text-center font-semibold">Playing Volleyball</p>
          <p className="text-sm opacity-70 text-center mt-1">I enjoy playing volleyball because it keep me active, helps me make friends, and is fun to play as part of a team.</p>
        </div>

        {/* Hobby 2 */}
        <div className="flex flex-col items-center">
          <div className="w-48 h-48 border-4 border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/pic7.jpg"
              alt="Dancing"
              width={200}
              height={200}
              className="w-full h-full object-cover"
            />
          </div>
          <p className="mt-3 text-lg opacity-80 text-center font-semibold">Dancing</p>
          <p className="text-sm opacity-70 text-center mt-1">I express myself creatively and stay active through dance.</p>
        </div>

        {/* Hobby 3 */}
        <div className="flex flex-col items-center">
          <div className="w-48 h-48 border-4 border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/pic1.jpg"
              alt="Traveling"
              width={200}
              height={200}
              className="w-full h-full object-cover"
            />
          </div>
          <p className="mt-3 text-lg opacity-80 text-center font-semibold">Traveling</p>
          <p className="text-sm opacity-70 text-center mt-1">I enjoy exploring new places and experiencing different cultures, and create unforgettable memories.</p>
        </div>

      </div>
    </section>
  );
}





function Contact() {
  return (
    <section
      id="contact"
      className="relative flex flex-col items-center justify-center w-screen min-h-screen pt-16 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/pic10.jpg')" }} // Replace with your background image
    >
      {/* Optional dark overlay for readability */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-8">
        <h2 className="text-3xl font-bold text-white mb-4 text-center">Contact Me</h2>

        {/* Social Icons with Text (No Links) */}
        <div className="flex flex-col md:flex-row gap-6 items-center">
          
          {/* Facebook */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white flex items-center justify-center">
              <Image
                src="/pic13.png"
                alt="Facebook"
                width={24}
                height={24}
              />
            </div>
            <span className="text-white opacity-80 font-medium">John Renzo Basbas</span>
          </div>

          {/* Gmail */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white flex items-center justify-center">
              <Image
                src="/pic12.png"
                alt="Gmail"
                width={24}
                height={24}
              />
            </div>
            <span className="text-white opacity-80 font-medium">jrbasbas@gbox.ncf.edu.ph</span>
          </div>

        </div>
      </div>
    </section>
  );
}

