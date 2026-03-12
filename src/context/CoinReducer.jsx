export const CoinReducer = (state, action) => {

    switch (action.type) {

        case "FETCH_TRENDING_COINS":
            return {
                ...state,
                trendingCoins: action.payload
            }
        case "FETCH_SEARCH_COINS":
            return{
                ...state,
                searchCoins: action.payload
            }
         case "FETCH_DETAIL":
            return {
                ...state,
                coin: action.payload
            }
        default:
            return state
    }

}