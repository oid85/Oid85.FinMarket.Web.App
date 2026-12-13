import { combineReducers } from 'redux'
import { appReducer } from './appReducer'
import { trendDynamicReducer } from './trendDynamicReducer'
import { compareBenchmarkReducer } from './compareBenchmarkReducer'
import { instrumentReducer } from './instrumentReducer'
import { fundamentalParameterReducer } from './fundamentalParameterReducer'
import { macroParameterReducer } from './macroParameterReducer'
import { weekTrendDeltaReducer } from './weekTrendDeltaReducer'
import { portfolioReducer } from './portfolioReducer'
import { bondAnalyseReducer } from './bondAnalyseReducer'
import { orderReducer } from './orderReducer'
import { filterReducer } from './filterReducer'
import { algoReducer } from './algoReducer'
import { statArbitrageReducer } from './statArbitrageReducer'
import { momentumReducer } from './momentumReducer'
import { followTrendReducer } from './followTrendReducer'

export const rootReducer = combineReducers({
    app: appReducer,
	trendDynamic: trendDynamicReducer,
    compareBenchmark: compareBenchmarkReducer,
    instrument: instrumentReducer,
    fundamentalParameter: fundamentalParameterReducer,
    macroParameter: macroParameterReducer,
    weekTrendDelta: weekTrendDeltaReducer,    
    portfolio: portfolioReducer,
    bondAnalyse: bondAnalyseReducer,
    order: orderReducer,
    filter: filterReducer,
    algo: algoReducer,
    statArbitrage: statArbitrageReducer,
    momentum: momentumReducer,
	followTrend: followTrendReducer
})