import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import bgimg from "../images/bg-img.jpg"

const Home = ({ history }) => {
 

  const nav = useNavigate();
  useEffect(() => {
    if (localStorage.getItem("userInfo1")) {
      nav('/s')
    }
  }, [history])

  return (
  <main className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-amber-100 via-white to-amber-200">
  <section className="w-full max-w-6xl h-[70vh] mx-auto grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden shadow-xl border border-amber-100 bg-white">
    
    {/* Left Visual Panel */}
    <figure className="hidden md:block relative">
      <img
        src={bgimg}
        alt="Vibrant illustration of people on phones in a pop-art style"
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
    </figure>

    {/* Right Content Panel */}

     <div className="flex flex-col justify-center p-8 md:p-12 gap-6 bg-background" style={{marginLeft:"30px"}}>
          <header className="space-y-3 ml-10">
            <h1 className="text-4xl font-bold leading-tight text-foreground text-balance">
              Create your circle.
              <br />
              <span className="text-primary">Share your world.</span>
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              Where conversations spark, trends are born, and your voice travels further.<br/> Join a community that moves at
              the speed of now.
            </p>
          </header>

           {/* Buttons */}
      <div className="flex items-center gap-4">
      
          <button onClick={() => nav("/register")} 
          type="button" class="text-white bg-amber-600 py-4! px-4! rounded-2xl">
          Register
        </button>
        <button
          onClick={() => nav("/login")}
          className=" border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition-colors py-4! px-4! rounded-2xl"
        >
          Login
        </button>
      </div>
      

          {/* Features */}
          <ul className="mt-2 grid gap-3 text-sm text-muted-foreground md:grid-cols-2">
            <li className="flex items-start gap-2">
              <span className="mt-1 inline-block h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
              <span>Real-time threads and replies</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 inline-block h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
              <span>Curate your feed with topics you love</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 inline-block h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
              <span>Safe spaces with modern tools</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 inline-block h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
              <span>Create, connect, and be seen</span>
            </li>
          </ul>
        </div>


  </section>
</main>


    
  )
}
export default Home;