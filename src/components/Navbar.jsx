import { Link, useLocation } from 'react-router-dom';
import Logo from '../assets/logo.png'

function Navbar() {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path;
    };

    return (
        <nav className="sticky top-0 z-50 backdrop-blur-md bg-black border">
            <div className="max-w-full mx-auto px-4 md:px-8 lg:px-40">
                <div className="flex items-center justify-between h-20">
                    <Link
                        to="/"
                        className='flex items-center justify-between text-white'
                       
                    >   <img  className='w-20 mr-5 hover:scale-105' src={Logo} alt="No image" />
                        <h1 className="text-3xl font-bold tracking-widest uppercase  text-white hover:scale-105 transition-all duration-300">NEONCRYPT</h1>
                    </Link>

                    <div className="flex items-center gap-6">
                        <Link
                            to="/"
                            className={`px-6 py-2 rounded-lg font-semibold tracking-wide uppercase transition-all duration-300 ${isActive('/')
                                ? ' text-white border border-white hover:scale-105 hover:shadow-[0_0_15px_rgba(255,255,255,0.3)]'
                                : 'text-white border border-white hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] hover:scale-105'
                                }`}
                        >
                            Trending
                        </Link>

                        <Link
                            to="/search"
                            className={`px-6 py-2 rounded-lg font-semibold tracking-wide uppercase transition-all duration-300 ${isActive('/search')
                                ? 'text-white border hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] hover:scale-105'
                                : 'border text-white hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] hover:scale-105'
                                }`}
                        >
                            Search
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
