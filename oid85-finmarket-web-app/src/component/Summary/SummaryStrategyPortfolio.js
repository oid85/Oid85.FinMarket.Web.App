import React from 'react'
import { CONSTANTS } from '../../constants'
import { Ticker } from '../Ticker/Ticker';
import './styles.css'

const formatNumber = (num) => {
    return new Intl.NumberFormat('ru-RU').format(num);
  };

const tickerSize = 38

export const SummaryStrategyPortfolio = ({portfolio}) => {    
    return (
        <React.Fragment>          
            <div className='summary-portfolio-container summary-border-style' style={{backgroundColor: CONSTANTS.COLOR_LIGHTGREEN}}>
                <div className='summary-container'><h6>{portfolio.description}</h6></div>
                <div>Текущие позиции</div>
                <div className='horizontal-container'>
                {
                    portfolio.positionTickers.map((positionTicker) => (
                        <div title={positionTicker.name}>
                            <div className='summary-border-style'><Ticker value={positionTicker.ticker} width={tickerSize} height={tickerSize} /></div>
                            <div className='summary-border-style' style={{backgroundColor: positionTicker.colorFill}}>
                                <div className='summary-position-text'>{positionTicker.ticker}</div>
                            </div>
                        </div>                        
                    ))
                }
                </div>
                <div>Сигналы</div>
                <div className='horizontal-container'>
                {
                    portfolio.signals.map((signal) => (
                        <div title={signal.name}>
                            <div className='summary-border-style'><Ticker value={signal.ticker} width={tickerSize} height={tickerSize} /></div>
                            <div className='summary-border-style' style={{backgroundColor: signal.colorFill}}>
                                <div className='summary-position-text'>{signal.ticker}</div>
                                <div hidden className='summary-position-text'>{`${signal.delta} %`}</div>
                            </div>
                        </div>
                    ))
                }
                </div>                
            </div> 
        </React.Fragment>                
    )
}