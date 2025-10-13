import React,{useState , useEffect} from 'react'
import axios from "axios";
import { Button, ButtonGroup } from '@chakra-ui/react'
import {toast} from 'react-toastify';
import { Link } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from "react-router-dom";
import PulseLoader from "react-spinners/PulseLoader";
import bgimg from "../images/bg-img.jpg"


const Login = ({history}) => {
  let [loading, setLoading] = useState(false);
  let [color, setColor] = useState("#000000");

const nav = useNavigate();


 useEffect(()=>{
    if(localStorage.getItem("userInfo1"))
    {
         nav('/s')
    }
  },[history])


const [data,setData] = useState({})
const handleClick = async (event) => {
      event.preventDefault();
    setLoading(true)
    if (!data.email || !data.password) {
      toast.warning('Please Fill all the Feilds',{position: toast.POSITION.TOP_LEFT})
      return;
    }

      const requestOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        
    };
    try{
    const response = await fetch('http://localhost:4000/api/users/login', requestOptions);
    const Data = await response.json();
    console.log(Data);
    
    if(Data.success){
    localStorage.setItem("userInfo1", JSON.stringify(Data));
    toast.success('Successful Login',{position: toast.POSITION.TOP_LEFT,autoClose:1000})
    setLoading(false)
    nav('/s')
    }
  else 
  {
    throw Data
  }
  }catch(Data){
      console.log(Data)
      toast.warning(Data.errors,{position: toast.POSITION.TOP_LEFT,autoClose:1000})
      setLoading(false)

  }
    
  }
function handleChange(event)
  {
       const {name,value} = event.target;

       setData((pre)=>{
         return {
         ...pre,
         [name]:value,

         }
       })

  }

  return (
<main className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-amber-100 via-white to-amber-200">
      <section className="w-full max-w-6xl h-[70vh] mx-auto grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden shadow-xl border border-amber-100 bg-white">
        
        {/* Left Visual Panel */}
        <figure className="hidden md:block relative">
          <img
            src={bgimg}
            alt="Illustration of modern communication"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
        </figure>

        {/* Right Login Panel */}
        <div className="flex flex-col justify-center p-8 md:p-12 space-y-4 border-2  rounded-2xl" style={{margin:"10px",padding: "20px"}} >
          <header className="space-y-2 text-center md:text-left border-black" >
                 <h1 className="text-4xl font-bold leading-tight text-foreground text-balance">
              Welcome Back 👋
            </h1>
             <p className="text-muted-foreground leading-relaxed">
              Login to continue your journey with us.
            </p>
          </header>

          {/* Loader */}
          {loading && (
            <div className="flex justify-center">
              <PulseLoader color={color} loading={loading} size={10} />
            </div>
          )}

          {/* Login Form */}
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                onChange={handleChange}
                type="email"
                name="email"
                className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                onChange={handleChange}
                type="password"
                name="password"
                className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                placeholder="••••••••"
              />
              <p className="mt-2 text-sm text-gray-500">
                Don’t have an account?{" "}
                <Link
                  to="/register"
                  className="text-amber-600 hover:text-amber-700 font-medium"
                >
                  Register
                </Link>
              </p>
            </div>

            <button
              onClick={handleClick}
              type="button"
              className="w-full bg-amber-600 text-white py-2! px-2! rounded-lg font-semibold hover:bg-amber-700 transition-all shadow-md"
            >
              Login
            </button>

             <div class="container px-5 py-24 mx-auto flex">
    <div class="lg:w-1/3 md:w-1/2 bg-white rounded-lg p-8 flex flex-col md:ml-auto w-full mt-10 md:mt-0 relative z-10 shadow-md">
      <h2 class="text-gray-900 text-lg mb-1 font-medium title-font">Feedback</h2>
      <p class="leading-relaxed mb-5 text-gray-600">Post-ironic portland shabby chic echo park, banjo fashion axe</p>
      <div class="relative mb-4">
        <label for="email" class="leading-7 text-sm text-gray-600">Email</label>
        <input type="email" id="email" name="email" class="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"/>
      </div>
      <div class="relative mb-4">
        <label for="message" class="leading-7 text-sm text-gray-600">Message</label>
        <textarea id="message" name="message" class="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 h-32 text-base outline-none text-gray-700 py-1 px-3 resize-none leading-6 transition-colors duration-200 ease-in-out"/></textarea>
      </div>
      <button class="text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg">Button</button>
      <p class="text-xs text-gray-500 mt-3">Chicharrones blog helvetica normcore iceland tousled brook viral artisan.</p>
    </div>
  </div>
          </form>
        </div>
      </section>
    </main>
  )
}
export default Login