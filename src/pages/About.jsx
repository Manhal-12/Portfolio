import { Link } from "react-router-dom"
// import swr3 from "../images/pexels-marek-piwnicki-3907296-8738493.jpg"
import swr4 from "../images/WhatsApp Image 2025-08-04 at 20.08.29_eb56db8b.jpg"
import Footer from "../Footer"


function About (){
    return  <div className="overflow-hidden">
    <div className="bg-pink-400 sm:w-full sm:h-[1200px]  h-[2500px] relative">

      {/* <img className="shadow-3xl shadow-black  w-full h-[1000px] " src={swr3} alt="" /> */}
        
    <div className="flex flex-col md:flex-row md:justify-between items-center px-5 md:px-10 py-5 text-pink-800" style={{ boxShadow: "5px 10px 10px pink" }}>
    <div className="flex space-x-2 items-center mb-4 md:mb-0">
      <i className="fa-solid fa-clipboard pt-1"></i>
      <h1 className="text-2xl font-semibold">PortFolio</h1>
    </div>

    <ul className="flex flex-col md:flex-row md:space-x-10 text-lg md:text-2xl items-center mb-4 md:mb-0 space-y-3 md:space-y-0">
      <Link to="/"><li className="pt-2 hover:underline">Home</li></Link>
                <Link to="/About"><li className="pt-2 hover:underline">About</li></Link>
                <Link to="/Contact"><li className="pt-2 hover:underline">Contact</li></Link>
    </ul>

    <button className="border-2 border-pink-800 px-3 py-2 rounded-lg">
      Get Free Resources
    </button>
  </div>
    <div className="sm:flex sm:justify-around gap-20 px-20 py-20 font-extralight text-2xl absolute top-72 text-white">
        <div>
        <img className="rounded-full w-[400px] h-96 border-2 border-blue-950 shadow-lg shadow-blue-300 " src={swr4} alt="" />
            
        </div>
                <div className="pt-20 sm:pt-0">
                    <h1 className="text-5xl font-bold text-white ">About me</h1>
        <p className="pt-10"> Hello! I'm Farhan Osman Alin a passionate front-end developer dedicated to creating <br />
          beautiful, responsive, and user-friendly websites. My expertise lies in combining <br /> 
          modern design principles with clean, efficient code to bring ideas to life on the web <br />
          Whether it's building personal portfolios, e-commerce platforms, or business websites <br />
          I strive to deliver high-quality solutions that exceed expectations.</p>
            <button className=" hover:shadow-2xl transition duration-300 bg-transparent py-3 px-14 rounded-3xl mt-10 border-2 border-white shadow-lg shadow-black font-bold text-[20px] ">Contact</button>
                </div>

            </div>

            <div className="text-5xl text-center text-white font-bold absolute sm:top-[800px] top-[1790px] left-[600px]">
                <h1>My courses </h1>
            </div>

            <div className="sm:flex justify-center gap-10 absolute top-[900px] left-96">
  <div className="sm:flex gap-10 sm:justify-center text-white">
    <div className="bg-pink-600 rounded-lg p-6 text-center shadow-md hover:bg-pink-950 transition duration-300">
      <p className="text-xl font-semibold">HTML</p>
    </div>
    <div className="bg-pink-600 rounded-lg p-6 text-center shadow-md hover:bg-pink-950 transition duration-300">
      <p className="text-xl font-semibold">CSS</p>
    </div>
    <div className="bg-pink-600 rounded-lg p-6 text-center shadow-md hover:bg-pink-950 transition duration-300">
      <p className="text-xl font-semibold">JavaScript</p>
    </div>
    <div className="bg-pink-600 rounded-lg p-6 text-center shadow-md hover:bg-pink-950 transition duration-300">
      <p className="text-xl font-semibold">React</p>
    </div>
  </div>
</div>
      



            </div>

            <Footer/>

            </div>
}


export default About