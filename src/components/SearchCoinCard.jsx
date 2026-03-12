import React from 'react'
import { Link } from 'react-router-dom'

const SearchCoinCard = ({coin}) => {
    console.log(coin)
    
    return (
        <Link to={`/coin/${coin.id}`}
            className="group block p-6 bg-white rounded-xl border border-gray-200 
            shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
        >
            <div className="flex items-center justify-between">

                {/* LEFT SIDE */}
                <div className="flex items-center gap-4">
                    <img
                        src={coin.large}
                        alt="Bitcoin"
                        className="w-14 h-14 rounded-full border border-gray-200 shadow-md"
                    />

                    <div>
                        <h3 className="text-xl font-bold text-gray-900 tracking-wide uppercase">
                            {coin.name}
                        </h3>

                        <p className="text-gray-500 font-semibold tracking-widest text-sm">
                            {coin.symbol}
                        </p>
                    </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="flex items-center gap-8">

                    {/* MARKET CAP */}
                    <div className="text-right">
                        <p className="text-gray-500 text-sm tracking-wide uppercase font-semibold mb-1">
                            Market Cap Rank
                        </p>

                        <p className="text-gray-900 font-bold text-lg">
                             #{coin.market_cap_rank}
                        </p>
                    </div>

                    {/* PRICE */}
                    {/* <div className="text-right">
                        <p className="text-gray-500 text-sm tracking-wide uppercase font-semibold mb-1">
                            Price
                        </p>

                        <p className="text-2xl font-bold text-gray-900">
                           ${coin.price}
                        </p>
                    </div> */}

                    {/* CHANGE */}
                    <div className="px-4 py-2 rounded-lg font-bold 
                    bg-green-100 text-green-600 shadow-sm">
                        110%
                    </div>

                </div>
            </div>
        </Link>
    )
}

export default SearchCoinCard