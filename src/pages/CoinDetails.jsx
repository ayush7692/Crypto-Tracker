import { useParams, Link } from 'react-router-dom';

import { useContext, useEffect } from 'react';
import { getCoinDetails } from '../context/CoinService';
import CoinContext from '../context/CoinContext';

function CoinDetail() {
    const { id } = useParams();

    const{coin,dispatch} = useContext(CoinContext)
    console.log(coin)

    const fetchdetail= async(id)=>{
        const data = await getCoinDetails(id)
        console.log(data)
        dispatch({
            type: "FETCH_DETAIL",
            payload: data
        })
    }

    useEffect(()=>{
        fetchdetail(id)
    },[id])


    if (!coin) {
        return (
            <div className="min-h-screen bg-gray-100 flex items-center justify-center">
                <div className="text-center space-y-4">
                    <h1 className="text-4xl font-bold text-gray-900">
                        Coin Not Found
                    </h1>

                    <Link
                        to="/"
                        className="inline-block px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold shadow-md hover:bg-blue-700 transition-all"
                    >
                        Back to Home
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100">
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 py-12">

                <div className="space-y-8">

                    {/* BACK BUTTON */}
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 px-5 py-2 bg-white border border-gray-200 rounded-lg shadow-md hover:shadow-lg transition"
                    >
                        ← Back
                    </Link>


                    {/* COIN HEADER */}
                    <div className="p-8 md:p-10 bg-white rounded-xl border border-gray-200 shadow-lg">
                        <div className="flex flex-col md:flex-row items-center gap-8">

                            <img
                                src={coin?.image?.large}
                                alt={"No Image "}
                                className="w-28 h-28 rounded-full border border-gray-200 shadow-md"
                            />

                            <div className="space-y-3 text-center md:text-left">

                                <div>
                                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                                        {coin.name}
                                    </h1>

                                    <p className="text-lg text-gray-500 font-semibold">
                                        {coin.symbol}
                                    </p>
                                </div>

                                <div className="flex flex-col md:flex-row items-center gap-4">

                                    <p className="text-4xl font-bold text-gray-900">
                                        ${coin.market_data.current_price.usd}
                                    </p>

                                    {/* <div
                                        className={`px-5 py-2 rounded-lg font-semibold 
                                        ${coin.change24h >= 0
                                                ? "bg-green-100 text-green-600"
                                                : "bg-red-100 text-red-600"
                                            }`}
                                    >
                                        {coin.change24h >= 0 ? "+" : ""}
                                        {coin.change24h.toFixed(2)}% (24h)
                                    </div> */}

                                </div>
                            </div>

                        </div>
                    </div>


                    {/* CHART */}
                    <div className="p-8 bg-white rounded-xl border border-gray-200 shadow-lg">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">
                            Price Chart
                        </h2>

                        <div className="h-64 flex items-center justify-center border border-gray-200 rounded-lg bg-gray-50">
                            <p className="text-gray-500 font-semibold">
                                Chart Placeholder
                            </p>
                        </div>
                    </div>


                    {/* STATS */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

                        <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-md">
                            <p className="text-gray-500 text-sm font-semibold mb-2">
                                Market Cap
                            </p>

                            <p className="text-2xl font-bold text-gray-900">
                                ${coin.market_data.market_cap.usd}
                            </p>
                        </div>

                        <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-md">
                            <p className="text-gray-500 text-sm font-semibold mb-2">
                                24h Volume
                            </p>

                            <p className="text-2xl font-bold text-gray-900">
                                {coin.market_data.high_24h.usd}M
                            </p>
                        </div>

                        <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-md">
                            <p className="text-gray-500 text-sm font-semibold mb-2">
                                Circulating Supply
                            </p>

                            <p className="text-2xl font-bold text-gray-900">
                                {coin.market_data.circulating_supply.toFixed(2)}M
                            </p>
                        </div>

                        <div className="p-6 bg-white rounded-xl border border-gray-200 shadow-md">
                            <p className="text-gray-500 text-sm font-semibold mb-2">
                                All Time High
                            </p>

                            <p className="text-2xl font-bold text-gray-900">
                                ${coin.market_data.ath.usd}
                            </p>
                        </div>

                    </div>


                    {/* ABOUT */}
                    <div className="p-8 bg-white rounded-xl border border-gray-200 shadow-lg">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">
                            About {coin.name}
                        </h2>

                        <p className="text-gray-600 leading-relaxed text-lg">
                            {coin.description.en}
                        </p>
                    </div>

                </div>

            </div>
        </div>
    );
}

export default CoinDetail;