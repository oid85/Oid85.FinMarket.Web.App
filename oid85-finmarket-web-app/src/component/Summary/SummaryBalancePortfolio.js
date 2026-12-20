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
                <div className='summary-container summary-portfolio-text'><h6>{portfolio.description}</h6></div>
                <div>Текущие позиции</div>
                <div className='horizontal-container'>
                {
                    portfolio.positionTickers.map((positionTicker) => (
                        <div>
                            <div className='border-style'><Ticker value={positionTicker} width={50} height={50} /></div>
                            <div>{positionTicker}</div>
                        </div>
                    ))
                }
                </div>
            </div> 
        </React.Fragment>              
    )
}