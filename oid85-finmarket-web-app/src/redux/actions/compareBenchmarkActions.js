import {
    SAGA_COMPARE_BENCHMARK,
    FETCH_COMPARE_BENCHMARK
} from '../types/compareBenchmarkTypes'


export const sagaCompareBenchmark = () => {
    return {
        type: SAGA_COMPARE_BENCHMARK
    }
}

export const fetchCompareBenchmark = (data) => {
    return {
        type: FETCH_COMPARE_BENCHMARK,
        payload: data
    }
}
