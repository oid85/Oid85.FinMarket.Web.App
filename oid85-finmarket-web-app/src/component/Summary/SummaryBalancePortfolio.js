import React from 'react'
import { CONSTANTS } from '../../constants'
import { Ticker } from '../Ticker/Ticker';
import './styles.css'

const formatNumber = (num) => {
    return new Intl.NumberFormat('ru-RU').format(num);
  };

export const SummaryBalancePortfolio = ({portfolio}) => {    
    return (
        <React.Fragment>          
            <div>
                <div className='summary-container'><h5>{portfolio.description}</h5></div>
                <div>Текущие позиции</div>
                <div className='horizontal-container'>
                {
                    portfolio.positionTickers.map((positionTicker) => (
                        <div>
                            <div className='summary-border-style'><Ticker value={positionTicker.ticker} width={100} height={100} /></div>
                            <div className='summary-border-style' style={{backgroundColor: positionTicker.colorFill}}>
                                <div>{positionTicker.ticker}</div>
                            </div>
                        </div>                        
                    ))
                }
                </div>
            </div> 
        </React.Fragment>              
    )
}