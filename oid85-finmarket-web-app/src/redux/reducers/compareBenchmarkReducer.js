import {
    FETCH_COMPARE_BENCHMARK    
} from '../types/compareBenchmarkTypes'

const initialState = {
    compareBenchmarkData: {}
}

export const compareBenchmarkReducer = (state = initialState, action) => {
    switch (action.type) {

        case FETCH_COMPARE_BENCHMARK:
            return {...state, compareBenchmarkData: {...action.payload}}

        default: return state
    }
}