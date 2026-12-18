import {call, put, select, takeEvery} from 'redux-saga/effects'
import {fetchSummary} from '../actions/summaryActions'
import {
    SAGA_SUMMARY
} from '../types/summaryTypes'
import {
    getSummaryFromApi
} from '../api/summaryApi'

export function* sagaWatcherSummary() {
    yield takeEvery(SAGA_SUMMARY, sagaWorkerSummary)
}

function* sagaWorkerSummary() {
    let result = yield call(getSummaryFromApi)    
    yield put(fetchSummary(result))
}
