import {call, put, select, takeEvery} from 'redux-saga/effects'
import {
    fetchBondLifePortfolioPositionList,
    fetchShareLifePortfolioPositionList,
    fetchShareMomentumLifePortfolioPositionList,
    fetchShareFollowTrendLifePortfolioPositionList,
    fetchEtfFollowTrendLifePortfolioPositionList,
    fetchThreeEtfLifePortfolioPositionList,
    fetchSevenEtfLifePortfolioPositionList,
    fetchLifeSuperPortfolio,
    fetchPortfolioBacktest
} from '../actions/portfolioActions'
import {
    SAGA_BOND_LIFE_PORTFOLIO_POSITION_LIST,
    SAGA_SHARE_LIFE_PORTFOLIO_POSITION_LIST,
    SAGA_SHARE_MOMENTUM_LIFE_PORTFOLIO_POSITION_LIST,
    SAGA_SHARE_FOLLOW_TREND_LIFE_PORTFOLIO_POSITION_LIST,
    SAGA_ETF_FOLLOW_TREND_LIFE_PORTFOLIO_POSITION_LIST,
    SAGA_THREE_ETF_LIFE_PORTFOLIO_POSITION_LIST,
    SAGA_SEVEN_ETF_LIFE_PORTFOLIO_POSITION_LIST,
    SAGA_LIFE_SUPER_PORTFOLIO,
    SAGA_PORTFOLIO_BACKTEST,
    SAGA_EDIT_SHARE_LIFE_PORTFOLIO_POSITION,
    SAGA_EDIT_LIFE_SUPER_PORTFOLIO_POSITION
} from '../types/portfolioTypes'
import {
    getBondLifePortfolioPositionListFromApi,
    getShareLifePortfolioPositionListFromApi,
    getShareMomentumLifePortfolioPositionListFromApi,
    getShareFollowTrendLifePortfolioPositionListFromApi,
    getEtfFollowTrendLifePortfolioPositionListFromApi,
    getThreeEtfLifePortfolioPositionListFromApi,
    getSevenEtfLifePortfolioPositionListFromApi,
    getLifeSuperPortfolioFromApi,
    getPortfolioBacktestFromApi,
    editShareLifePortfolioPositionFromApi,
    editLifeSuperPortfolioPositionFromApi
} from '../api/portfolioApi'

const currentPortfolioPosition = (state) => state.portfolio.currentPortfolioPosition
const currentPortfolioName = (state) => state.portfolio.portfolioName
const currentOrderField = (state) => state.order.orderField

export function* sagaWatcherPortfolio() {
    yield takeEvery(SAGA_BOND_LIFE_PORTFOLIO_POSITION_LIST, sagaWorkerBondLifePortfolioPositionList)
    yield takeEvery(SAGA_SHARE_LIFE_PORTFOLIO_POSITION_LIST, sagaWorkerShareLifePortfolioPositionList)
    yield takeEvery(SAGA_SHARE_MOMENTUM_LIFE_PORTFOLIO_POSITION_LIST, sagaWorkerShareMomentumLifePortfolioPositionList)
    yield takeEvery(SAGA_SHARE_FOLLOW_TREND_LIFE_PORTFOLIO_POSITION_LIST, sagaWorkerShareFollowTrendLifePortfolioPositionList)
    yield takeEvery(SAGA_ETF_FOLLOW_TREND_LIFE_PORTFOLIO_POSITION_LIST, sagaWorkerEtfFollowTrendLifePortfolioPositionList)
    yield takeEvery(SAGA_THREE_ETF_LIFE_PORTFOLIO_POSITION_LIST, sagaWorkerThreeEtfLifePortfolioPositionList)
    yield takeEvery(SAGA_SEVEN_ETF_LIFE_PORTFOLIO_POSITION_LIST, sagaWorkerSevenEtfLifePortfolioPositionList)
    yield takeEvery(SAGA_LIFE_SUPER_PORTFOLIO, sagaWorkerLifeSuperPortfolio)
    yield takeEvery(SAGA_PORTFOLIO_BACKTEST, sagaWorkerPortfolioBacktest)
    yield takeEvery(SAGA_EDIT_SHARE_LIFE_PORTFOLIO_POSITION, sagaWorkerEditShareLifePortfolioPosition)
    yield takeEvery(SAGA_EDIT_LIFE_SUPER_PORTFOLIO_POSITION, sagaWorkerEditLifeSuperPortfolioPosition)
}

function* sagaWorkerBondLifePortfolioPositionList() {
    let orderField = yield select(currentOrderField)
    let result = yield call(getBondLifePortfolioPositionListFromApi, orderField)    
    yield put(fetchBondLifePortfolioPositionList(result))
}

function* sagaWorkerShareLifePortfolioPositionList() {
    let orderField = yield select(currentOrderField)
    let result = yield call(getShareLifePortfolioPositionListFromApi, orderField)    
    yield put(fetchShareLifePortfolioPositionList(result))
}

function* sagaWorkerEditShareLifePortfolioPosition() {
    let portfolioPosition = yield select(currentPortfolioPosition)
    yield call(editShareLifePortfolioPositionFromApi, portfolioPosition.ticker, portfolioPosition.size)
    let orderField = yield select(currentOrderField)
    let result = yield call(getShareLifePortfolioPositionListFromApi, orderField)    
    yield put(fetchShareLifePortfolioPositionList(result))
}

function* sagaWorkerShareMomentumLifePortfolioPositionList() {
    let orderField = yield select(currentOrderField)
    let result = yield call(getShareMomentumLifePortfolioPositionListFromApi, orderField)    
    yield put(fetchShareMomentumLifePortfolioPositionList(result))
}

function* sagaWorkerShareFollowTrendLifePortfolioPositionList() {
    let orderField = yield select(currentOrderField)
    let result = yield call(getShareFollowTrendLifePortfolioPositionListFromApi, orderField)    
    yield put(fetchShareFollowTrendLifePortfolioPositionList(result))
}

function* sagaWorkerEtfFollowTrendLifePortfolioPositionList() {
    let orderField = yield select(currentOrderField)
    let result = yield call(getEtfFollowTrendLifePortfolioPositionListFromApi, orderField)    
    yield put(fetchEtfFollowTrendLifePortfolioPositionList(result))
}

function* sagaWorkerThreeEtfLifePortfolioPositionList() {
    let orderField = yield select(currentOrderField)
    let result = yield call(getThreeEtfLifePortfolioPositionListFromApi, orderField)    
    yield put(fetchThreeEtfLifePortfolioPositionList(result))
}

function* sagaWorkerSevenEtfLifePortfolioPositionList() {
    let orderField = yield select(currentOrderField)
    let result = yield call(getSevenEtfLifePortfolioPositionListFromApi, orderField)    
    yield put(fetchSevenEtfLifePortfolioPositionList(result))
}

function* sagaWorkerLifeSuperPortfolio() {    
    let result = yield call(getLifeSuperPortfolioFromApi)    
    yield put(fetchLifeSuperPortfolio(result))
}

function* sagaWorkerEditLifeSuperPortfolioPosition() {
    let portfolioPosition = yield select(currentPortfolioPosition)
    yield call(editShareLifePortfolioPositionFromApi, portfolioPosition.name, portfolioPosition.weight)
    let result = yield call(getLifeSuperPortfolioFromApi)    
    yield put(fetchLifeSuperPortfolio(result))
}

function* sagaWorkerPortfolioBacktest() {
    let portfolioName = yield select(currentPortfolioName)
    let result = yield call(getPortfolioBacktestFromApi, portfolioName)    
    yield put(fetchPortfolioBacktest(result))
}
