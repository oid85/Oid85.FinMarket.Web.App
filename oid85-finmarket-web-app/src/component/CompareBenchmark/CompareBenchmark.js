import React, { useEffect } from 'react'
import {useDispatch, useSelector} from 'react-redux'
import { sagaCompareBenchmark } from '../../redux/actions/compareBenchmarkActions'
import {Calendar} from '../Calendar/Calendar'
import Loader from '../Loader/Loader'
import { Ticker } from '../Ticker/Ticker'
import './styles.css'

export const CompareBenchmark = () => {
    
    const dispatch = useDispatch()
    const loading = useSelector(state => state.app.loading)
    const compareBenchmarkData = useSelector(state => state.compareBenchmark.compareBenchmarkData)

    useEffect(() => {
        dispatch(sagaCompareBenchmark())
    }, [])

    return (
        <React.Fragment>
        {
            !compareBenchmarkData.result || loading
            ? <Loader/>
            :
            <div>
                <div className='horizontal-container'>             
                    {
                        compareBenchmarkData.result.data.map((dataItem, index) => (
                            <div className='compare-benchmark-calendar-cell compare-benchmark-border-style'>
                                <Calendar key = {index} date = {dataItem.date} />
                            </div>                    
                        ))
                    }             
                </div>
                <div className='horizontal-container'>             
                    {
                        compareBenchmarkData.result.data.map((dataItem, index) => (
                            <div>
                                {
                                    dataItem.moreItems.map((moreItem) => (
                                        <div 
                                            title={`${moreItem.date}, ${moreItem.ticker}, изм. ${moreItem.yield} %, лучше индекса на ${moreItem.deltaYieldBenchmark} %`}
                                            className='compare-benchmark-ticker-cell compare-benchmark-border-style' 
                                            style={{backgroundColor: moreItem.colorFill}}>
                                            <div className='horizontal-container'>
                                                <div><Ticker value={moreItem.ticker} width={18} height={18} /></div>
                                                <div>{moreItem.ticker}</div>
                                                <div hidden>{`${moreItem.deltaYieldBenchmark} %`}</div>
                                            </div>
                                        </div>
                                    ))
                                }
                            </div>                    
                        ))
                    }             
                </div>
                <div className='horizontal-container'>             
                    {
                        compareBenchmarkData.result.data.map((dataItem, index) => (
                            <div 
                                title={`${dataItem.benchmarkItem.date}, ${dataItem.benchmarkItem.ticker}, изм. ${dataItem.benchmarkItem.yield} %`}
                                className='compare-benchmark-ticker-cell compare-benchmark-border-style' 
                                style={{backgroundColor: dataItem.benchmarkItem.colorFill}}>
                                {dataItem.benchmarkItem.ticker}
                            </div>                      
                        ))
                    }             
                </div>    
                <div className='horizontal-container'>             
                    {
                        compareBenchmarkData.result.data.map((dataItem, index) => (
                            <div>
                                {
                                    dataItem.lessItems.map((lessItem) => (
                                        <div 
                                            title={`${lessItem.date}, ${lessItem.ticker}, изм. ${lessItem.yield} %, хуже индекса на ${lessItem.deltaYieldBenchmark} %`}
                                            className='compare-benchmark-ticker-cell compare-benchmark-border-style' 
                                            style={{backgroundColor: lessItem.colorFill}}>
                                            <div className='horizontal-container'>
                                                <div><Ticker value={lessItem.ticker} width={18} height={18} /></div>
                                                <div>{lessItem.ticker}</div>
                                                <div hidden>{`${lessItem.deltaYieldBenchmark} %`}</div>
                                            </div>
                                        </div>
                                    ))
                                }
                            </div>                   
                        ))
                    }             
                </div>                                             
            </div>       
        }
        </React.Fragment>                
    )
}