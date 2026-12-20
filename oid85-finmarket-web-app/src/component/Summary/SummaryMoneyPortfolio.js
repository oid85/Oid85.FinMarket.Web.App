import React from 'react'
import { CONSTANTS } from '../../constants'
import './styles.css'

const formatNumber = (num) => {
    return new Intl.NumberFormat('ru-RU').format(num);
  };

export const SummaryMoneyPortfolio = ({name, money}) => {    
    return (
        <React.Fragment>          
            <div 
                title={name} 
                className='summary-money-container summary-border-style' 
                style={{backgroundColor: CONSTANTS.COLOR_LIGHTGREEN}}
                >
                <div className='summary-container summary-money-text'>{name}</div>                 
                <div className='summary-container summary-money-value'>{`${formatNumber(money)} руб.`}</div>                 
            </div> 
        </React.Fragment>                
    )
}