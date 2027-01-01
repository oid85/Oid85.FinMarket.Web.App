import React, { useEffect } from 'react'
import {useDispatch, useSelector} from 'react-redux'
import { 
    fetchCurrentPortfolioPosition,
    sagaLifeSuperPortfolio, showEditPortfolioPositionModal
} from '../../redux/actions/portfolioActions'
import Loader from '../Loader/Loader'
import 'bootstrap/dist/css/bootstrap.css'
import './styles.css'
import { CONSTANTS } from '../../constants'
import { LifePortfolioTotalSum } from './LifePortfolioTotalSum'
import { LifePortfolioYieldMetric } from './LifePortfolioYieldMetric'
import { LifePortfolioEquityDiagram } from './LifePortfolioEquityDiagram'
import { EditWeightPortfolioPositionModal } from './EditWeightPortfolioPositionModal'

export const LifeSuperPortfolio = () => {
    
    const dispatch = useDispatch()
    const loading = useSelector(state => state.app.loading)
    const portfolioData = useSelector(state => state.portfolio.lifeSuperPortfolioData)    

    useEffect(() => {
        dispatch(sagaLifeSuperPortfolio())
    }, [])

    const formatNumber = (num) => {
        return new Intl.NumberFormat('ru-RU').format(num);
    };     

    return (
        <React.Fragment>
        {
            !portfolioData.result || loading
            ? <Loader/>
            :
            <div className='life-portfolio-container'>
                <div>
                    <div className='horizontal-container'>
                        <LifePortfolioTotalSum title={"Сумма портфеля"} text={"Сумма портфеля"} value={portfolioData.result.totalSum} eunit={"руб."} />
                        <LifePortfolioYieldMetric title={"Год"} text={"Год"} yieldRub={portfolioData.result.moneyStatistics.yearYield} yieldPercent={portfolioData.result.moneyStatistics.yearYieldPercent} />
                        <LifePortfolioYieldMetric title={"Квартал"} text={"Квартал"} yieldRub={portfolioData.result.moneyStatistics.monthYield} yieldPercent={portfolioData.result.moneyStatistics.monthYieldPercent} />
                        <LifePortfolioYieldMetric title={"Месяц"} text={"Месяц"} yieldRub={portfolioData.result.moneyStatistics.quarterYield} yieldPercent={portfolioData.result.moneyStatistics.quarterYieldPercent} />                        
                        <LifePortfolioYieldMetric title={"Неделя"} text={"Неделя"} yieldRub={portfolioData.result.moneyStatistics.weekYield} yieldPercent={portfolioData.result.moneyStatistics.weekYieldPercent} />
                        <LifePortfolioYieldMetric title={"День"} text={"День"} yieldRub={portfolioData.result.moneyStatistics.dayYield} yieldPercent={portfolioData.result.moneyStatistics.dayYieldPercent} />
                    </div>                              
                </div>                
                <div className='horizontal-container'>
                    <div className='life-portfolio-container'>
                        <LifePortfolioEquityDiagram series={portfolioData.result.moneyStatistics.equitySeries}/>
                        <LifePortfolioEquityDiagram series={portfolioData.result.moneyStatistics.equitySeries}/>
                    </div>            
                    <div className='life-portfolio-container'>
                        <LifePortfolioEquityDiagram series={portfolioData.result.moneyStatistics.equitySeries}/>
                        <LifePortfolioEquityDiagram series={portfolioData.result.moneyStatistics.equitySeries}/>
                    </div>                             
                </div>                      
                <div>Состав</div>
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
                    portfolioData.result.portfolios.map((portfolio) => (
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
        }
        <EditWeightPortfolioPositionModal />
        </React.Fragment>                
    )
}