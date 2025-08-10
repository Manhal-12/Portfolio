import { Link } from "react-router-dom";
import sawir from "../images/ChatGPT Image Aug 4, 2025, 08_05_29 PM.png"
import Footer from "../Footer";

function Contact () {
  return <div className="bg-pink-950 sm:w-full sm:h-[1200px] h-[2000px] relative overflow-hidden">
          <img className="shadow-3xl shadow-black  w-full h-[1200px] " src={sawir} alt="" />
    
  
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
    <div className="min-h-[96] bg-gradient-to-br from-pink-950 to-pink-500 text-white p-8 absolute top-80 sm:left-36 ">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
     
        <div>
          <h2 className="text-3xl font-bold mb-4">Send Message</h2>
          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="First Name" className="p-3 rounded bg-pink-800 text-white w-full" />
              <input type="text" placeholder="Last Name" className="p-3 rounded bg-pink-800 text-white w-full" />
            </div>
            <input type="email" placeholder="Email" className="p-3 rounded bg-pink-800 text-white w-full" />
            <input type="text" placeholder="Subject" className="p-3 rounded bg-pink-800 text-white w-full" />
            <textarea placeholder="Tell me about your project..." rows="4" className="p-3 rounded bg-pink-800 text-white w-full"></textarea>
            <button type="submit" className="bg-pink-600 hover:bg-pink-700 px-6 py-3 rounded font-semibold">
              Send
            </button>
          </form>
        </div>

       
        <div>
          <h2 className="text-3xl font-bold mb-4">Contact Information</h2>
          <div className="space-y-4">
            <div className="bg-pink-800 p-4 rounded">
              <p className="text-white">Email</p>
              <p>farhanosmanaalin@gmail.com</p>
            </div>
            <div className="bg-pink-800 p-4 rounded">
              <p className="text-white">Phone</p>
              <p>+252-613-76-28-93</p>
            </div>
            <div className="bg-pink-800 p-4 rounded">
              <p className="text-white">Location</p>
              <p>Mogadishu   ,   Somalia</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    
 <div className="sm:flex sm:justify-around gap-20 w-full sm:pl-0 pl-10  text-white bg-pink-800 sm:h-[300px] h-[1200px]  pt-10 text-2xl absolute sm:top-[900px] top-[1200px] left-23">
        <div className=" sm:pt-0  pt-10">
            <h3 className="text-3xl pb-2 font-bold">Quick Links</h3>

            <ul className="font-extralight ">
                  <Link to="/"><li className="pt-2 hover:underline">Home</li></Link>
                <Link to="/About"><li className="pt-2 hover:underline">About</li></Link>
                <Link to="/Contact"><li className="pt-2 hover:underline">Contact</li></Link>
            </ul>
        </div>
        <div className=" sm:pt-0 pt-10">
            <h3 className="text-3xl pb-2 font-bold">Contact Info</h3>
            <p className="pt-2">Hadiid street</p>
            <p className="pt-2">Mogadishu, Somalia</p>
        </div>
        <div className=" sm:pt-0  pt-10">
            <h3 className="text-3xl pb-2 font-bold">Follow Us</h3>
            <div className="grid grid-cols-1">
                <a className="pt-2" href="#">FaceBook</a>
                <a className="pt-2" href="#">InstiGram</a>
                <a className="pt-2" href="#">Twitter</a>
            </div>
        </div>

        <div className="text-4xl pt-10">
            <a  href="mailto:farhanosmanaalin@gmail.com" className="text-white  hover:underline text-2xl">farhanosmanaalin@gmail.com</a>
      <p className="flex items-center text-sm mt-2"><i className="fas fa-map-marker-alt mr-2 text-2xl"></i> Mogadishu, Somalia</p>
      <a href="https://wa.me/252613955250" target="_blank" rel="noopener noreferrer" className="flex items-center  mt-2 text-2xl text-white"><i className="fab fa-whatsapp mr-2"></i> ‪+252-613-76-28-93‬</a>

        </div>
    </div>

    <Footer/>
    </div>
  
};

export default Contact;
