import {
    SAGA_SUMMARY,
    FETCH_SUMMARY
} from '../types/summaryTypes'


export const sagaSummary = () => {
    return {
        type: SAGA_SUMMARY
    }
}

export const fetchSummary = (data) => {
    return {
        type: FETCH_SUMMARY,
        payload: data
    }
}
