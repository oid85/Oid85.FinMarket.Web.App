import {sendAnalyticPostRequest} from './api'

export const getCompareBenchmarkFromApi = async () => {
    return sendAnalyticPostRequest('compare-benchmark/get', {})
}
