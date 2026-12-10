import React from 'react'
import { CONSTANTS } from '../../constants';
import { Ticker } from '../Ticker/Ticker';
import './styles.css'

const GetColor = (value) => {
    if (!value) { return CONSTANTS.COLOR_WHITE }
    if (value > 60) { return CONSTANTS.COLOR_LIGHTRED }
    if (value > 50) { return CONSTANTS.COLOR_LIGHTYELLOW }
    return CONSTANTS.COLOR_LIGHTGREEN
}

export const MomentumTickerStopStatistic = ({tickerStatistic}) => {
    return (
        <React.Fragment>          
            <div className='horizontal-container'>                
                <div className='momentum-ticker-statistic-number border-style'>{tickerStatistic.number}</div>
                <div className='border-style'><Ticker value={tickerStatistic.ticker} width={30} height={30} /></div>                
                <div className='momentum-ticker-statistic-ticker border-style' style={{backgroundColor: GetColor(tickerStatistic.countTriggerStopPercent)}}>{`${tickerStatistic.ticker}`}</div>
                <div className='momentum-ticker-statistic-value border-style' style={{backgroundColor: GetColor(tickerStatistic.countTriggerStopPercent)}}>{`${tickerStatistic.countBuy} шт.`}</div>
                <div className='momentum-ticker-statistic-value border-style' style={{backgroundColor: GetColor(tickerStatistic.countTriggerStopPercent)}}>{`${tickerStatistic.countTriggerStop} шт.`}</div>
                <div className='momentum-ticker-statistic-value border-style' style={{backgroundColor: GetColor(tickerStatistic.countTriggerStopPercent)}}>{`${tickerStatistic.countTriggerStopPercent} %`}</div>
            </div>
        </React.Fragment>
    )
}