import React from 'react'
import {useDispatch} from 'react-redux'
import { 
    fetchCurrentPortfolioPosition,
    showEditPortfolioPositionModal
} from '../../redux/actions/portfolioActions'
import 'bootstrap/dist/css/bootstrap.css'
import './styles.css'

export const LifeSuperPortfolioTable = ({title, portfolios}) => {
    
    const dispatch = useDispatch()

    const formatNumber = (num) => {
        return new Intl.NumberFormat('ru-RU').format(num);
    };     

    return (
        <React.Fragment>
            <div className='life-portfolio-container'>
                <div>{title}</div>
                <div className='horizontal-container'>
                    <div className='life-portfolio-border-style life-portfolio-number'>№</div>                    
                    <div className='life-portfolio-border-style life-portfolio-name'>Наименование</div>
                    <div className='life-portfolio-border-style life-portfolio-broker-name'>Брокер</div>
                    <div className='life-portfolio-border-style life-portfolio-description'>Описание</div>
                    <div className='life-portfolio-border-style life-portfolio-weight'>Вес</div>
                    <div className='life-portfolio-border-style life-portfolio-percent'>Доля (расч.), %</div>    
                    <div className='life-portfolio-border-style life-portfolio-delta-text'>Изм., руб</div>   
                    <div className='life-portfolio-border-style life-portfolio-recommendation'>Рекоменд.</div>   
                    <div className='life-portfolio-border-style life-portfolio-cost'>Стоимость (расч.), руб</div>
                    <div className='life-portfolio-border-style life-portfolio-life-cost'>Стоимость (life), руб</div>
                    <div className='life-portfolio-border-style life-portfolio-free-money'>Деньги, руб</div>                              
                </div>
                {
                    portfolios.map((portfolio) => (
                        <div className='horizontal-container'>
                            <div className='life-portfolio-border-style life-portfolio-number' style={{backgroundColor: portfolio.colorFill}}>{portfolio.number}</div>
                            <div className='life-portfolio-border-style life-portfolio-name' style={{backgroundColor: portfolio.colorFill}}>{portfolio.name}</div>
                            <div className='life-portfolio-border-style life-portfolio-broker-name' style={{backgroundColor: portfolio.colorFill}}>{portfolio.brokerName}</div>
                            <div className='life-portfolio-border-style life-portfolio-description' style={{backgroundColor: portfolio.colorFill}}>{portfolio.description}</div>
                            <div 
                                className='life-portfolio-border-style life-portfolio-weight' 
                                style={{backgroundColor: portfolio.colorFill}}
                                onDoubleClick={() => {
                                    dispatch(fetchCurrentPortfolioPosition({ name: portfolio.name, weight: portfolio.weight }))
                                    dispatch(showEditPortfolioPositionModal())
                                }}
                                >{portfolio.weight}</div>
                            <div className='life-portfolio-border-style life-portfolio-percent' style={{backgroundColor: portfolio.colorFill}}>{`${formatNumber(portfolio.percent)} %`}</div>
                            <div className='life-portfolio-border-style life-portfolio-delta-text' style={{backgroundColor: portfolio.colorFill}}>{portfolio.deltaPercentText}</div>  
                            <div className='life-portfolio-border-style life-portfolio-recommendation' style={{backgroundColor: portfolio.colorFill}}>{portfolio.recommendation}</div>  
                            <div className='life-portfolio-border-style life-portfolio-cost' style={{backgroundColor: portfolio.colorFill}}>{`${formatNumber(portfolio.cost)} руб`}</div>  
                            <div className='life-portfolio-border-style life-portfolio-life-cost' style={{backgroundColor: portfolio.colorFill}}>{`${formatNumber(portfolio.lifeCost)} руб`}</div>                              
                            <div className='life-portfolio-border-style life-portfolio-free-money' style={{backgroundColor: portfolio.colorFill}}>{`${formatNumber(portfolio.money)} руб`}</div>                              
                        </div>
                    ))
                }
            </div>        
        </React.Fragment>                
    )
}