import {sendAnalyticPostRequest} from './api'

export const getSummaryFromApi = async () => {
    return sendAnalyticPostRequest('summary/get', {})
}

