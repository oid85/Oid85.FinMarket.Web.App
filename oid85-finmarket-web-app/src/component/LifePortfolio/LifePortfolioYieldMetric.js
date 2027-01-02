import React from 'react'
import { CONSTANTS } from '../../constants'
import './styles.css'

const getColor = (value) => {
    if (!value) { return CONSTANTS.COLOR_WHITE }    
    if (value < 0) { return CONSTANTS.COLOR_LIGHTRED }
    if (value > 0) { return CONSTANTS.COLOR_LIGHTGREEN }
    return CONSTANTS.COLOR_WHITE
}

const getFontColor = (value) => {
    if (!value) { return CONSTANTS.COLOR_BLACK }    
    if (value < 0) { return CONSTANTS.COLOR_DARKRED }
    if (value > 0) { return CONSTANTS.COLOR_DARKGREEN }
    return CONSTANTS.COLOR_WHITE
}

const getSign = (value) => {
    if (!value) { return '' }    
    if (value < 0) { return '' }
    if (value > 0) { return '+' }
    return ''
}

const formatNumber = (num) => {
    return new Intl.NumberFormat('ru-RU').format(num);
  };

export const LifePortfolioYieldMetric = ({title, text, yieldRub, yieldPercent}) => {
    return (
        <React.Fragment>          
            <div title={title} className='life-portfolio-metric border-style' style={{backgroundColor: getColor(yieldRub)}}>
                <div className='life-portfolio-container life-portfolio-metric-description'>{text}</div>
                <div 
                    className='life-portfolio-container life-portfolio-metric-value'
                    style={{color: getFontColor(yieldRub)}}>
                    {`${getSign(yieldRub)}${formatNumber(yieldRub)} руб. (${getSign(yieldPercent)}${formatNumber(yieldPercent)} %)`}
                </div>                
            </div> 
        </React.Fragment>                
    )
}