import {
    FETCH_SUMMARY    
} from '../types/summaryTypes'

const initialState = {
    summaryData: {}
}

export const summaryReducer = (state = initialState, action) => {
    switch (action.type) {

        case FETCH_SUMMARY:
            return {...state, summaryData: {...action.payload}}

        default: return state
    }
}