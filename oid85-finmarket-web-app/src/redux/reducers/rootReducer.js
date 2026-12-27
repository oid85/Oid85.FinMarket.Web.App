import { combineReducers } from 'redux'
import { appReducer } from './appReducer'
import { trendDynamicReducer } from './trendDynamicReducer'
import { compareBenchmarkReducer } from './compareBenchmarkReducer'
import { compareSmaReducer } from './compareSmaReducer'
import { instrumentReducer } from './instrumentReducer'
import { fundamentalParameterReducer } from './fundamentalParameterReducer'
import { macroParameterReducer } from './macroParameterReducer'
import { weekTrendDeltaReducer } from './weekTrendDeltaReducer'
import { portfolioReducer } from './portfolioReducer'
import { orderReducer } from './orderReducer'
import { filterReducer } from './filterReducer'
import { algoReducer } from './algoReducer'
import { statArbitrageReducer } from './statArbitrageReducer'
import { momentumReducer } from './momentumReducer'
import { followTrendReducer } from './followTrendReducer'
import { summaryReducer } from './summaryReducer'

export const rootReducer = combineReducers({
    app: appReducer,
	trendDynamic: trendDynamicReducer,
    compareBenchmark: compareBenchmarkReducer,
	compareSma: compareSmaReducer,
    instrument: instrumentReducer,
    fundamentalParameter: fundamentalParameterReducer,
    macroParameter: macroParameterReducer,
    weekTrendDelta: weekTrendDeltaReducer,    
    portfolio: portfolioReducer,
    order: orderReducer,
    filter: filterReducer,
    algo: algoReducer,
    statArbitrage: statArbitrageReducer,
    momentum: momentumReducer,
	followTrend: followTrendReducer,
	summary: summaryReducer
})