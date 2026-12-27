import {
    SAGA_COMPARE_SMA,
    FETCH_COMPARE_SMA
} from '../types/compareSmaTypes'


export const sagaCompareSma = () => {
    return {
        type: SAGA_COMPARE_SMA
    }
}

export const fetchCompareSma = (data) => {
    return {
        type: FETCH_COMPARE_SMA,
        payload: data
    }
}
