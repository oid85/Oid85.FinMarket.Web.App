import {sendAnalyticPostRequest} from './api'

export const getCompareSmaFromApi = async () => {
    return sendAnalyticPostRequest('compare-sma/get', {})
}
