import React from 'react'
import { Link } from 'react-router-dom'

const TrendingCoinCard = ({ coin }) => {
    return (
        <Link to={`/coin/${coin.item.id}`}
        
            className="group relative p-6 bg-white rounded-xl border border-gray-200 
            shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
        >
            <div className="space-y-4">

                {/* TOP */}
                <div className="flex items-center justify-between">
                    <img
                        src={coin.item.large}
                        alt={coin.item.name}
                        className="w-12 h-12 rounded-full border border-gray-200 shadow-sm"
                    />

                    <div className="px-3 py-1 rounded-lg font-bold text-sm 
                    bg-gray-100 text-gray-700 shadow-sm">
                        #{coin.item.market_cap_rank}
                    </div>
                </div>

                {/* NAME */}
                <div>
                    <h3 className="text-xl font-bold text-gray-900 tracking-wide uppercase">
                        {coin.item.name}
                    </h3>

                    <p className="text-gray-500 font-semibold tracking-widest uppercase">
                        {coin.item.symbol}
                    </p>
                </div>

                {/* PRICE */}
                <div className="pt-2 border-t border-gray-200">
                    <p className="text-2xl font-bold text-gray-900">
                        ${coin.item.data.price.toFixed(3)}
                    </p>
                </div>

            </div>
        </Link>
    )
}

export default TrendingCoinCard