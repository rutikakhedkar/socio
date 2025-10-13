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
  <main className="min-h-screen flex items-center justify-center bg-background">
  <section className="w-full max-w-6xl p-4 md:p-8 bg-amber-300 rounded-xl shadow-md">
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {/* Left visual panel */}
      <figure className="overflow-hidden rounded-xl border bg-card">
        <img
          src={bgimg}
          alt="Vibrant illustration of people on phones in a pop-art style"
          className="h-64 w-full object-cover md:h-full"
        />
      </figure>

      {/* Right content panel */}
      <div className="flex flex-col justify-center gap-6 rounded-xl border bg-card p-6 md:p-10">
        <header className="space-y-2">
          <h1 className="text-balance text-3xl font-semibold leading-tight text-primary md:text-4xl">
            Create your circle. Share your world.
          </h1>
          <p className="text-pretty text-muted-foreground">
            Where conversations spark, trends are born, and your voice travels
            further. Join a community that moves at the speed of now.
          </p>
        </header>

        {/* Navigation buttons */}
        <div className="flex items-center gap-3">
          <button
            className="btn btn-light btn-lg mr-2 border-amber-300"
            onClick={() => nav("/register")}
          >
            Register
          </button>
          <button
            className="btn btn-dark btn-lg"
            onClick={() => nav("/login")}
          >
            Login
          </button>
        </div>

        <ul className="mt-2 grid gap-2 text-sm text-muted-foreground md:grid-cols-2">
          <li className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
            Real-time threads and replies
          </li>
          <li className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
            Curate your feed with topics you love
          </li>
          <li className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
            Safe spaces with modern tools
          </li>
          <li className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
            Create, connect, and be seen
          </li>
        </ul>
      </div>
    </div>
  </section>
</main>

    
  )
}
export default Home;