import { Link } from "react-router-dom";

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="mt-20 bg-gray-950 border-t border-gray-700">
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 py-12">

                {/* TOP */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

                    {/* BRAND */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold tracking-wide bg-white bg-clip-text text-transparent">
                            NEONCRYPT
                        </h3>

                        <p className="text-gray-400 text-sm leading-relaxed">
                            Real-time cryptocurrency market data and tracking
                            with a modern crypto analytics dashboard.
                        </p>
                    </div>


                    {/* NAVIGATION */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-bold text-white">
                            Navigation
                        </h4>

                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link
                                    to="/"
                                    className="text-gray-400 hover:text-blue-400 transition-colors"
                                >
                                    Trending Coins
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/search"
                                    className="text-gray-400 hover:text-purple-400 transition-colors"
                                >
                                    Search
                                </Link>
                            </li>
                        </ul>
                    </div>


                    {/* SOCIAL */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-bold text-white">
                            Connect
                        </h4>

                        <div className="flex gap-4">

                            <a
                                href="#"
                                className="w-10 h-10 flex items-center justify-center rounded-lg 
                                bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 
                                transition"
                            >
                                𝕏
                            </a>

                            <a
                                href="#"
                                className="w-10 h-10 flex items-center justify-center rounded-lg 
                                bg-purple-500/20 text-purple-400 hover:bg-purple-500/30 
                                transition"
                            >
                                💬
                            </a>

                            <a
                                href="#"
                                className="w-10 h-10 flex items-center justify-center rounded-lg 
                                bg-pink-500/20 text-pink-400 hover:bg-pink-500/30 
                                transition"
                            >
                                ⚙
                            </a>

                        </div>
                    </div>

                </div>


                {/* MIDDLE */}
                <div className="border-t border-gray-700 pt-8">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">

                        <p className="text-gray-500 text-sm">
                            © {currentYear} NEONCRYPT. All rights reserved.
                        </p>

                        <div className="flex gap-6 text-sm">
                            <a
                                href="#"
                                className="text-gray-500 hover:text-blue-400 transition"
                            >
                                Privacy Policy
                            </a>

                            <a
                                href="#"
                                className="text-gray-500 hover:text-purple-400 transition"
                            >
                                Terms of Service
                            </a>

                            <a
                                href="#"
                                className="text-gray-500 hover:text-pink-400 transition"
                            >
                                Disclaimer
                            </a>
                        </div>

                    </div>
                </div>


                {/* BOTTOM */}
                <div className="mt-8 pt-8 border-t border-gray-700">
                    <p className="text-center text-xs text-gray-500 uppercase tracking-wide">
                        Data provided for educational purposes only
                    </p>
                </div>

            </div>
        </footer>
    );
}

export default Footer;