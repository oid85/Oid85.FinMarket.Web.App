import React, { useEffect } from 'react'
import {useDispatch, useSelector} from 'react-redux'
import { 
    sagaBondLifePortfolioPositionList
} from '../../redux/actions/portfolioActions'
import { 
    fetchOrderField
} from '../../redux/actions/orderActions'
import Loader from '../Loader/Loader'
import {Ticker} from '../Ticker/Ticker'
import 'bootstrap/dist/css/bootstrap.css'
import './styles.css'
import { CONSTANTS } from '../../constants'
import { LifePortfolioTotalSum } from './LifePortfolioTotalSum'
import { LifePortfolioYieldMetric } from './LifePortfolioYieldMetric'
import { LifePortfolioEquityDiagram } from './LifePortfolioEquityDiagram'

export const BondLifePortfolio = () => {
    
    const dispatch = useDispatch()
    const loading = useSelector(state => state.app.loading)
    const portfolioData = useSelector(state => state.portfolio.bondLifePortfolioPositionListData)    

    useEffect(() => {
        dispatch(sagaBondLifePortfolioPositionList())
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
                <div>Статистика по доходности</div>
                <div>
                    <div className='horizontal-container'>
                        <LifePortfolioTotalSum title={"Сумма портфеля"} text={"Сумма портфеля"} value={portfolioData.result.totalSum} eunit={"руб."} />
                        <LifePortfolioTotalSum title={"Деньги"} text={"Деньги"} value={portfolioData.result.money} eunit={"руб."} />
                        <LifePortfolioYieldMetric title={"Год"} text={"Год"} yieldRub={portfolioData.result.moneyStatistics.yearYield} yieldPercent={portfolioData.result.moneyStatistics.yearYieldPercent} />
                        <LifePortfolioYieldMetric title={"Квартал"} text={"Квартал"} yieldRub={portfolioData.result.moneyStatistics.monthYield} yieldPercent={portfolioData.result.moneyStatistics.monthYieldPercent} />
                        <LifePortfolioYieldMetric title={"Месяц"} text={"Месяц"} yieldRub={portfolioData.result.moneyStatistics.quarterYield} yieldPercent={portfolioData.result.moneyStatistics.quarterYieldPercent} />                        
                        <LifePortfolioYieldMetric title={"Неделя"} text={"Неделя"} yieldRub={portfolioData.result.moneyStatistics.weekYield} yieldPercent={portfolioData.result.moneyStatistics.weekYieldPercent} />
                        <LifePortfolioYieldMetric title={"День"} text={"День"} yieldRub={portfolioData.result.moneyStatistics.dayYield} yieldPercent={portfolioData.result.moneyStatistics.dayYieldPercent} />
                    </div>                              
                </div>
                <div>За последний квартал</div>
                <div className='horizontal-container'>
                    <div className='life-portfolio-container'>
                        <LifePortfolioEquityDiagram series={portfolioData.result.moneyStatistics.equitySeries}/>
                    </div>               
                </div>  
                <div>Состав по эмитентам</div>
                <div className='horizontal-container'>
                    <div className='life-portfolio-border-style life-portfolio-number'>№</div>
                    <div className='life-portfolio-border-style' style={{width: 24}}></div>
                    <div className='life-portfolio-border-style life-portfolio-name'>Наименование</div>         
                    <div className='life-portfolio-border-style life-portfolio-rating'>Рейтинг</div>         
                    <div className='life-portfolio-border-style life-portfolio-percent'>Доля (life), %</div>                    
                    <div className='life-portfolio-border-style life-portfolio-percent'>Доля (расч.), %</div>                    
                    <div className='life-portfolio-border-style life-portfolio-delta-percent-text'>Изм., %</div>
                    <div className='life-portfolio-border-style life-portfolio-recommendation'>Рекоменд.</div>
                    <div className='life-portfolio-border-style life-portfolio-cost'>Стоимость (life), руб</div>                    
                </div>
                {
                    portfolioData.result.emitentPositions.map((emitentPosition) => (
                        <div className='horizontal-container'>
                            <div className='life-portfolio-border-style life-portfolio-number' style={{backgroundColor: emitentPosition.colorFill}}>{emitentPosition.number}</div>
                            <div className='life-portfolio-border-style'><Ticker value={emitentPosition.alias} width={22} height={22} /></div>
                            <div className='life-portfolio-border-style life-portfolio-name' style={{backgroundColor: emitentPosition.colorFill}}>{emitentPosition.emitentName}</div>
                            <div className='life-portfolio-border-style life-portfolio-rating' style={{backgroundColor: emitentPosition.colorFill}}>{emitentPosition.rating}</div>
                            <div className='life-portfolio-border-style life-portfolio-percent' style={{backgroundColor: emitentPosition.colorFill}}>{`${formatNumber(emitentPosition.lifePercent)} %`}</div>                            
                            <div className='life-portfolio-border-style life-portfolio-percent' style={{backgroundColor: emitentPosition.colorFill}}>{`${formatNumber(emitentPosition.percent)} %`}</div>                            
                            <div className='life-portfolio-border-style life-portfolio-delta-percent-text' style={{backgroundColor: emitentPosition.colorFill}}>{emitentPosition.deltaPercentText}</div>  
                            <div className='life-portfolio-border-style life-portfolio-recommendation' style={{backgroundColor: emitentPosition.colorFill}}>{emitentPosition.recommendation}</div>  
                            <div className='life-portfolio-border-style life-portfolio-cost' style={{backgroundColor: emitentPosition.colorFill}}>{`${formatNumber(emitentPosition.lifeCost)} руб.`}</div>
                        </div>
                    ))
                }                                    
                <div>Состав по бумагам</div>
                {
                    portfolioData.result.emitentPositions.map((emitentPosition) => (
                        <div className='horizontal-container life-portfolio-container'>
                            <div className='life-portfolio-border-style' style={{backgroundColor: emitentPosition.colorFill}}>
                            <div className='life-portfolio-emitent-name'>{emitentPosition.emitentName}</div>                                   
                            <div className='life-portfolio-emitent-name'>{emitentPosition.rating}</div>                                   
                            <div className='life-portfolio-emitent-name'>{`${formatNumber(emitentPosition.lifePercent)} %`}</div>                                   
                            <div className='life-portfolio-emitent-name'>{`${formatNumber(emitentPosition.lifeCost)} руб.`}</div>                                   
                            </div>                                                        
                            {
                                emitentPosition.bondPositions.map((bondPosition) => (
                                    <div className='life-portfolio-border-style' style={{backgroundColor: bondPosition.colorFill}}>
                                        <div className='life-portfolio-bond-name'>{bondPosition.name}</div>
                                        <div className='life-portfolio-bond-name'>{`${formatNumber(bondPosition.lifeSize)} шт.`}</div>                                    
                                        <div className='life-portfolio-bond-name'>{`${formatNumber(bondPosition.lifeCost)} руб.`}</div>                                    
                                    </div>
                                ))
                            }                     
                        </div>
                    ))
                }
            </div>
        }
        </React.Fragment>                
    )
}