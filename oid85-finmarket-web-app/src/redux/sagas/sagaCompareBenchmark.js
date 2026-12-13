import {call, put, select, takeEvery} from 'redux-saga/effects'
import {fetchCompareBenchmark} from '../actions/compareBenchmarkActions'
import {
    SAGA_COMPARE_BENCHMARK
} from '../types/compareBenchmarkTypes'
import {
    getCompareBenchmarkFromApi
} from '../api/compareBenchmarkApi'

export function* sagaWatcherCompareBenchmark() {
    yield takeEvery(SAGA_COMPARE_BENCHMARK, sagaWorkerCompareBenchmark)
}

function* sagaWorkerCompareBenchmark() {
    let result = yield call(getCompareBenchmarkFromApi)    
    yield put(fetchCompareBenchmark(result))
}
