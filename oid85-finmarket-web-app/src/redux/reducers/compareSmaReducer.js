import {
    FETCH_COMPARE_SMA  
} from '../types/compareSmaTypes'

const initialState = {
    compareSmaData: {}
}

export const compareSmaReducer = (state = initialState, action) => {
    switch (action.type) {

        case FETCH_COMPARE_SMA:
            return {...state, compareSmaData: {...action.payload}}

        default: return state
    }
}