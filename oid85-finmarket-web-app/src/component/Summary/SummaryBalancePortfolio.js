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
                        <div className='border-style' style={{backgroundColor: CONSTANTS.COLOR_LIGHTGREEN}}>
                            <div><Ticker value={positionTicker} width={60} height={60} /></div>
                            <div>{positionTicker}</div>
                        </div>
                    ))
                }
                </div>
            </div> 
        </React.Fragment>              
    )
}