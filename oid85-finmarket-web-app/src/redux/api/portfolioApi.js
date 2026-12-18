import {sendAnalyticPostRequest} from './api'

export const getBondLifePortfolioPositionListFromApi = async (orderField) => {
    return sendAnalyticPostRequest('bond-life-portfolio/position/list', {orderField})
}

export const getShareLifePortfolioPositionListFromApi = async (orderField) => {
    return sendAnalyticPostRequest('share-life-portfolio/position/list', {orderField})
}

export const editShareLifePortfolioPositionFromApi = async (ticker, size) => {
    return sendAnalyticPostRequest('share-life-portfolio/position/edit', {ticker, size})
}

export const getShareMomentumLifePortfolioPositionListFromApi = async (orderField) => {
    return sendAnalyticPostRequest('share-momentum-life-portfolio/position/list', {orderField})
}

export const getShareFollowTrendLifePortfolioPositionListFromApi = async (orderField) => {
    return sendAnalyticPostRequest('share-follow-trend-life-portfolio/position/list', {orderField})
}

export const getEtfFollowTrendLifePortfolioPositionListFromApi = async (orderField) => {
    return sendAnalyticPostRequest('etf-follow-trend-life-portfolio/position/list', {orderField})
}

export const getThreeEtfLifePortfolioPositionListFromApi = async (orderField) => {
    return sendAnalyticPostRequest('three-etf-life-portfolio/position/list', {orderField})
}

export const getSevenEtfLifePortfolioPositionListFromApi = async (orderField) => {
    return sendAnalyticPostRequest('seven-etf-life-portfolio/position/list', {orderField})
}

export const getLifeSuperPortfolioFromApi = async () => {
    return sendAnalyticPostRequest('life-super-portfolio/position/list', {})
}

export const editLifeSuperPortfolioPositionFromApi = async (name, weight) => {
    return sendAnalyticPostRequest('life-super-portfolio/position/edit', {name, weight})
}

export const getPortfolioBacktestFromApi = async (portfolioName) => {
    return sendAnalyticPostRequest('portfolio/backtest', {portfolioName})
}
