import React from 'react'
import './styles.css'

const formatNumber = (num) => {
    return new Intl.NumberFormat('ru-RU').format(num);
  };

export const SummaryMoneyPortfolio = ({portfolio}) => {    
    return (
        <React.Fragment>          
            <div 
                title={portfolio.description} 
                className='summary-money-container summary-border-style' 
                style={{backgroundColor: portfolio.colorFill}}
                >
                <div className='summary-container summary-money-text'>{portfolio.description}</div>                 
                <div className='summary-container summary-money-value'>{`${formatNumber(portfolio.totalSum)} руб.`}</div>
                {
                    portfolio.money == 0 ? <div></div> : <div className='summary-container summary-money-value'>{`${formatNumber(portfolio.money)} руб.`}</div>
                }
            </div> 
        </React.Fragment>                
    )
}