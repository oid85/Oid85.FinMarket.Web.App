import {call, put, select, takeEvery} from 'redux-saga/effects'
import {fetchCompareSma} from '../actions/compareSmaActions'
import {
    SAGA_COMPARE_SMA
} from '../types/compareSmaTypes'
import {
    getCompareSmaFromApi
} from '../api/compareSmaApi'

export function* sagaWatcherCompareSma() {
    yield takeEvery(SAGA_COMPARE_SMA, sagaWorkerCompareSma)
}

function* sagaWorkerCompareSma() {
    let result = yield call(getCompareSmaFromApi)    
    yield put(fetchCompareSma(result))
}
