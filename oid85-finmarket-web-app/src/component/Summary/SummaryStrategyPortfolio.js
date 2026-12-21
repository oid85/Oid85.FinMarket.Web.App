import React from 'react'
import { CONSTANTS } from '../../constants'
import { Ticker } from '../Ticker/Ticker';
import './styles.css'

const formatNumber = (num) => {
    return new Intl.NumberFormat('ru-RU').format(num);
  };

export const SummaryStrategyPortfolio = ({portfolio}) => {    
    return (
        <React.Fragment>          
            <div>
                <div className='summary-container'><h6>{portfolio.description}</h6></div>
                <div>Текущие позиции</div>
                <div className='horizontal-container'>
                {
                    portfolio.positionTickers.map((positionTicker) => (
                        <div className='border-style' style={{backgroundColor: CONSTANTS.COLOR_LIGHTGREEN}}>
                            <div><Ticker value={positionTicker} width={50} height={50} /></div>
                            <div>{positionTicker}</div>
                        </div>
                    ))
                }
                </div>
                <div>Сигналы</div>
                <div className='horizontal-container'>
                {
                    portfolio.signals.map((signal) => (
                        <div className='border-style' style={{backgroundColor: signal.colorFill}}>
                            <div><Ticker value={signal.ticker} width={50} height={50} /></div>
                            <div>{signal.ticker}</div>
                            <div>{`${signal.delta} %`}</div>
                        </div>
                    ))
                }
                </div>                
            </div> 
        </React.Fragment>                
    )
}