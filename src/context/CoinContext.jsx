import { createContext, useReducer } from "react";
import { CoinReducer } from "./CoinReducer";

const CoinContext = createContext()
export default CoinContext

export const CoinProvider = ({ children }) => {

    const initialState = {
        trendingCoins: [],
        searchCoins:[],
        coins: [],
        coin: null,
    }


    const [state, dispatch] = useReducer(CoinReducer, initialState)



    return (
        <CoinContext.Provider value={{ ...state, dispatch }}>
            {children}
        </CoinContext.Provider>
    )

}


