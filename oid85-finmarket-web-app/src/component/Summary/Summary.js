import React, { useEffect } from 'react'
import {useDispatch, useSelector} from 'react-redux'
import { sagaSummary } from '../../redux/actions/summaryActions'
import {Calendar} from '../Calendar/Calendar'
import Loader from '../Loader/Loader'
import { Ticker } from '../Ticker/Ticker'
import './styles.css'
import { SummaryBalancePortfolio } from './SummaryBalancePortfolio'
import { SummaryMoneyPortfolio } from './SummaryMoneyPortfolio'
import { SummaryStrategyPortfolio } from './SummaryStrategyPortfolio'

export const Summary = () => {
    
    const dispatch = useDispatch()
    const loading = useSelector(state => state.app.loading)
    const summaryData = useSelector(state => state.summary.summaryData)

    useEffect(() => {
        dispatch(sagaSummary())
    }, [])

    return (
        <React.Fragment>
        {
            !summaryData.result || loading
            ? <Loader/>
            :
            <div className='summary-container'>
                <div className='horizontal-container'>
                {
                    summaryData.result.summaryMoneyPortfolios.map((summaryMoneyPortfolio) => (
                        <SummaryMoneyPortfolio portfolio={summaryMoneyPortfolio} />
                    ))
                }
                </div>
                <div className='horizontal-container'>
                    <div>
                        <SummaryStrategyPortfolio portfolio={summaryData.result.momentum} />
                        <SummaryStrategyPortfolio portfolio={summaryData.result.shareWeekUltimateSmoother} />
                        <SummaryStrategyPortfolio portfolio={summaryData.result.etfWeekUltimateSmoother} />
                        <SummaryStrategyPortfolio portfolio={summaryData.result.futureWeekUltimateSmoother} />
                    </div> 
                    <div>
                        <SummaryBalancePortfolio portfolio={summaryData.result.share} />
                        <SummaryBalancePortfolio portfolio={summaryData.result.sevenEtf} />
                        <SummaryBalancePortfolio portfolio={summaryData.result.threeEtf} />
                    </div>
                </div>
            </div>
        }
        </React.Fragment>                
    )
}