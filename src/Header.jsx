import { Link } from "react-router-dom"
import pic1 from "./images/7866f4508301f5b75c26cb328948bbc1.jpg"
import myp2 from "./images/item.png"
import myp4 from "./images/Calculator.png"
import myoo from "./images/Maan.jpg"
import Footer from "./Footer"
import img1 from "./images/WhatsApp Image 2025-08-04 at 20.08.29_eb56db8b.jpg"
import img2 from "./images/ChatGPT Image Aug 4, 2025, 08_05_29 PM.png"
import img3 from "./images/ppic.jpg"
import img4 from "./images/app.jpg"

function Header(){
    return  <>
   <div className="overflow-hidden">
  {/* Navbar */}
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

  {/* Main Content */}
  <div className="flex flex-col md:flex-row items-center justify-center md:space-x-20 mt-10 px-5">
    {/* Text Section */}
    <div className="mt-10 md:mt-40 text-center md:text-left">
      <h1 className="border-2 border-pink-800 p-2 rounded-lg w-full md:w-[300px] text-2xl font-semibold text-pink-800">
        Hei, I'm Farhan
      </h1>
      <h1 className="border-2 border-pink-800 p-2 rounded-lg w-full md:w-[300px] text-2xl font-semibold text-pink-800 my-3">
        I'm Web Developer
      </h1>
      <p>
        Developers create diagrams that help programmers write computer code. <br className="hidden md:block" />
        Software developers create the computer applications that allow users to do <br className="hidden md:block" />
        specific tasks and the underlying systems that run the devices or control networks.
      </p>
      <div className="flex flex-col md:flex-row items-center">
        <button className='hover:shadow-2xl transition duration-300 bg-pink-800 text-white p-2 rounded-lg mt-4 md:ml-4'>
          <a href="#projects">My Projects</a>
        </button>
        <button className="hover:shadow-2xl transition duration-300 text-pink-800 border-2 border-pink-800 p-2 rounded-lg mt-4 md:ml-4">
          Hire Me!
        </button>
      </div>
    </div>

    {/* Image Section */}
    <div className="mt-5 relative">
      <img className="w-[250px] h-[250px] md:w-[300px] md:h-[400px] rounded-full" src={img1} alt="" />
      <img className="w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full absolute top-[50px] left-[50px] md:relative md:top-[-392px] md:left-[-90px]" src={img2} alt="" />
    </div>
  </div>
</div>


        <div className="sm:flex justify-center gap-20  text-white items-center mt-10 bg-pink-400 py-48 ">
            <div>
                <img className="rounded-full sm:w-[400px] sm:h-96 w-[300px] h-[250px] border-2 border-pink-800 shadow-lg shadow-blue-300 " src={img1  } alt="" />
            </div>
            <div className="font-extralight sm:text-2xl ml-7 mt-10 sm:mt-0 sm:ml-0">
                <h1 className="text-5xl font-bold text-white ">About me</h1>
        <p className="pt-10"> Hello! I'm farhan osman a passionate front-end developer dedicated to creating <br />
          beautiful, responsive, and user-friendly websites. My expertise lies in combining <br /> 
          modern design principles with clean, efficient code to bring ideas to life on the web <br />
          Whether it's building personal portfolios, e-commerce platforms, or business websites <br />
          I strive to deliver high-quality solutions that exceed expectations.</p>
            <button className=" hover:shadow-2xl transition duration-300 bg-white text-pink-800 py-3 px-14 rounded-3xl mt-10 border-2 border-white shadow-lg shadow-black font-bold text-[20px] ">Contact</button>

            </div>
 
        </div>

        <div className="text-center text-white mt-20 relative">
            <h1 className="sm:text-5xl text-3xl font-bold text-pink-400">My Projects</h1>

            <div className="sm:flex justify-center grid grid-cols-1 ml-10 sm:ml-0 gap-10 mt-10">
                <div className="bg-pink-900 border-2 border-white sm:w-[360px] w-[260px]  sm:h-[500px] h-[260px] shadow-lg shadow-pink-300 rounded-lg">
                    <img className=" sm:w-[360px] sm:h-[250px]" src={img3} alt="" />

                    <h1 className="sm:text-3xl font-extralight pt-10">Simple Portfolio</h1>
                    <p className="sm:text-2xl font-bold pt-4">Lorem ipsum dolor sit amet adipisicing elit.</p>

                </div>
                <div className="bg-pink-900 border-2 border-white h-[300px] w-[260px] sm:w-[360px] sm:h-[500px] shadow-lg shadow-pink-300 rounded-lg">
                    <img className=" sm:w-[360px] sm:h-[250px] h-[190px] w-[270px] " src={img4} alt="" />
                    <h1 className="sm:text-3xl font-extralight sm:pt-10 pt-2">App Design</h1>
                    <p className="sm:text-2xl font-bold pt-4">Lorem ipsum dolor sit amet adipisicing elit.</p>

                </div>
                <div className="bg-pink-900 border-2 border-white h-[260px] w-[260px] sm:w-[360px] sm:h-[500px] shadow-lg shadow-pink-300 rounded-lg">
                    <img className=" sm:w-[360px] sm:h-[250px]   " src={myp2} alt="" />
                    <h1 className="sm:text-3xl font-extralight pt-10">Digital Tv Project</h1>
                    <p className="sm:text-2xl font-bold pt-4">Lorem ipsum dolor sit amet adipisicing elit.</p>

                </div>
            </div>

            <Link to="/Projects"><li className="text-2xl font-bold absolute top-72 bg-black py-2 px-8 rounded-3xl shadow-lg shadow-gray-600 border-2 border-white sm:left-[1000px] " href="Projects">View All</li></Link>

 
        </div>


<Link to="Seminars"><button className="text-2xl text-center bg-pink-700 px-8 py-4 rounded-3xl text-white mt-20 ml-[500px]">View Seminars</button></Link>

        <div>


              <div className="flex justify-between mx-20 text-pink-800 mt-14 ">
                 <h1 className="text-3xl font-bold pt-4">Comments of My Clients</h1>
                 {/* <button className="text-2xl text-center bg-blue-600 px-8 py-4 rounded-3xl text-white">View Seminars</button> */}
              </div>

              <div className="sm:grid sm:grid-cols-2 mx-20 my-20">
                    <div className="sm:flex bg-gray-200 w-150 px-10 py-4 mb-5 rounded-2xl">
                        <img className="w-40 h-40 rounded-full" src={img1} alt="" />
                        <div className="mt-10 ml-6">
                             <h1 className="text-2xl font-semibold pb-3">Manhal osman</h1>
                             <p className="text-2xl"> when U are with her your skill goes perfect</p>
                        </div>
                    </div>

                     <div className="sm:flex bg-gray-200 w-150 px-10 py-4 mb-5 rounded-2xl">
                        <img className="w-40 h-40 rounded-full" src="https://i.pinimg.com/1200x/35/3b/a7/353ba7e195d1ff1f0079706ff47ebfc5.jpg" alt="" />
                        <div className="mt-10 ml-6">
                             <h1 className="text-2xl font-semibold pb-3">Mohamed Afrah</h1>
                            <p className="text-2xl"> your design skill is going to be perfect if mohamed is with u </p>
                        </div>
                    </div>

                     

                     
                    
              </div>
        </div>

        

    
    

     <Footer/>
    </>
}

export default Header