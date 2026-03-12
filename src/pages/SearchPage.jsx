import { useContext, useEffect, useState } from 'react';
import SearchCoinCard from '../components/SearchCoinCard';
import CoinContext from '../context/CoinContext';
import { SearchCoins } from '../context/CoinService';

function Search() {
    const [searchTerm, setSearchTerm] = useState('');

     const{searchCoins,dispatch}=useContext(CoinContext)

    // const[filtercoins,setFiltercoins]=useState([])

    const submitHandler=async(e)=>{
        e.preventDefault()
        const data = await SearchCoins(searchTerm)
        dispatch({
            type:"FETCH_SEARCH_COINS",
            payload: data
        })
        setSearchTerm('')
    }


    return (
        <div className="min-h-screen bg-gray-100">
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 py-12">

                <div className="space-y-10">

                    {/* HEADER */}
                    <div className="text-center space-y-3">
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 tracking-wide">
                            Search Crypto
                        </h1>

                        <p className="text-gray-500 text-lg">
                            Find your favorite cryptocurrency
                        </p>
                    </div>


                    {/* SEARCH INPUT */}
                    <div className="max-w-xl mx-auto">

                        <form onSubmit={submitHandler} className="space-y-4">
                            <input
                                type="text"
                                placeholder="Search by name or symbol..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full px-6 py-4 rounded-xl border border-gray-200 
                                bg-white shadow-md focus:outline-none focus:ring-2 
                                focus:ring-blue-500 transition-all duration-300"
                            />

                            <button
                                type="submit"
                                className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 
                                text-white rounded-xl font-semibold tracking-wide 
                                transition-all duration-300 shadow-md"

                                // onClick={()=>{
                                //     const filteredData=searchCoins.filter((coin)=> coin.item.name.toLowerCase().includes(searchTerm.toLowerCase()) || coin.item.symbol.toLowerCase().includes(searchTerm.toLowerCase()) )
                                //     setFiltercoins(filteredData)
                                // }}

                            >
                                Search Coin
                            </button>
                        </form>

                    </div>


                    {/* RESULT SECTION */}
                    <div className="space-y-4">

                    {searchCoins.length>0?
                        (searchCoins.map((coin)=>{
                            return(<SearchCoinCard key={coin.id} coin={coin} />)
                        })):

                        <div className="text-center py-16">
                            <p className="text-gray-500 text-lg font-semibold">
                               😒💵--  No cryptocurrencies found
                            </p>
                        </div>

                    }
                        
                    </div>

                </div>

            </div>
        </div>
    );
}

export default Search;