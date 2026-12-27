import React from 'react'
import ReactDOM from 'react-dom/client'
import {thunk} from 'redux-thunk'
import { applyMiddleware, createStore, compose } from 'redux'
import { Provider } from 'react-redux'
import createSagaMiddleware from 'redux-saga'
import App from './App'
import reportWebVitals from './reportWebVitals'
import { rootReducer } from './redux/reducers/rootReducer'
import { sagaWatcherTrendDynamic } from './redux/sagas/sagaTrendDynamic'
import { sagaWatcherCompareBenchmark } from './redux/sagas/sagaCompareBenchmark'
import { sagaWatcherCompareSma } from './redux/sagas/sagaCompareSma'
import { sagaWatcherInstrument } from './redux/sagas/sagaInstrument'
import { sagaWatcherFundamentalParameter } from './redux/sagas/sagaFundamentalParameter'
import { sagaWatcherMacroParameter } from './redux/sagas/sagaMacroParameter'
import { sagaWatcherWeekTrendDelta } from './redux/sagas/sagaWeekTrendDelta'
import { sagaWatcherPortfolio } from './redux/sagas/sagaPortfolio'
import { sagaWatcherAlgo } from './redux/sagas/sagaAlgo'
import { sagaWatcherStatArbitrage } from './redux/sagas/sagaStatArbitrage'
import { sagaWatcherMomentum } from './redux/sagas/sagaMomentum'
import { sagaWatcherFollowTrend } from './redux/sagas/sagaFollowTrend'
import { sagaWatcherSummary } from './redux/sagas/sagaSummary'
import 'bootstrap/dist/css/bootstrap.min.css'

const saga = createSagaMiddleware()

const middlewareEnhancer = applyMiddleware(saga, thunk)
const composedEnhancers = compose(middlewareEnhancer)

const store = createStore(rootReducer, undefined, composedEnhancers)

saga.run(sagaWatcherTrendDynamic)
saga.run(sagaWatcherCompareBenchmark)
saga.run(sagaWatcherCompareSma)
saga.run(sagaWatcherInstrument)
saga.run(sagaWatcherFundamentalParameter)
saga.run(sagaWatcherMacroParameter)
saga.run(sagaWatcherWeekTrendDelta)
saga.run(sagaWatcherPortfolio)
saga.run(sagaWatcherAlgo)
saga.run(sagaWatcherStatArbitrage)
saga.run(sagaWatcherMomentum)
saga.run(sagaWatcherFollowTrend)
saga.run(sagaWatcherSummary)

const root = ReactDOM.createRoot(document.getElementById('root'))

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
)

reportWebVitals()
