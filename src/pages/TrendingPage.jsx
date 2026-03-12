import TrendingCoinCard from '../components/TrendingCoinCard';
import { useContext, useEffect } from 'react';
import CoinContext from '../context/CoinContext';
import { fetchTrendingCoins } from '../context/CoinService';

function TrendingCoins() {

    const { trendingCoins, dispatch } = useContext(CoinContext)

    const getTrendingCoins = async () => {
        const data = await fetchTrendingCoins()
        dispatch({
            type: "FETCH_TRENDING_COINS",
            payload: data
        })
    }

    useEffect(() => {
        getTrendingCoins()
    }, [])

    return (
        <div className="min-h-screen bg-gray-100">
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 py-12">

                <div className="space-y-10">

                    {/* HEADER */}
                    <div className="text-center space-y-3">
                        <h1 className="text-4xl md:text-5xl font-bold tracking-wide text-gray-900">
                            Trending Coins
                        </h1>

                        <p className="text-gray-500 text-lg">
                            Real-time cryptocurrency market data
                        </p>
                    </div>




                    {/* GRID */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {
                            trendingCoins.map((coin) => (
                                <TrendingCoinCard
                                    key={coin.item.id}
                                    coin={coin}
                                />
                            ))
                        }
                    </div>

                </div>

            </div>
        </div>
    );
}

export default TrendingCoins;