import React, { useEffect } from 'react'
import {useDispatch, useSelector} from 'react-redux'
import { 
    fetchCurrentPortfolioPosition,
    sagaShareLifePortfolioPositionList,
    showEditPortfolioPositionModal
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
import { EditSizePortfolioPositionModal } from './EditSizePortfolioPositionModal'

export const ShareLifePortfolio = () => {
    
    const dispatch = useDispatch()
    const loading = useSelector(state => state.app.loading)
    const portfolioData = useSelector(state => state.portfolio.shareLifePortfolioPositionListData)    

    useEffect(() => {
        dispatch(sagaShareLifePortfolioPositionList())
    }, [])

    const formatNumber = (num) => {
        return new Intl.NumberFormat('ru-RU').format(num);
      };     
    
    const textColor = (num) => {
        if (num < -10) { return CONSTANTS.COLOR_DARKRED }
        if (num < 0) { return CONSTANTS.COLOR_RED }
        return CONSTANTS.COLOR_DARKGREEN;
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
                        <LifePortfolioYieldMetric title={"Год"} text={"Год"} yieldRub={portfolioData.result.moneyStatistics.yearYield} yieldPercent={portfolioData.result.moneyStatistics.yearYieldPercent} />
                        <LifePortfolioYieldMetric title={"Квартал"} text={"Квартал"} yieldRub={portfolioData.result.moneyStatistics.monthYield} yieldPercent={portfolioData.result.moneyStatistics.monthYieldPercent} />
                        <LifePortfolioYieldMetric title={"Месяц"} text={"Месяц"} yieldRub={portfolioData.result.moneyStatistics.quarterYield} yieldPercent={portfolioData.result.moneyStatistics.quarterYieldPercent} />                        
                        <LifePortfolioYieldMetric title={"Неделя"} text={"Неделя"} yieldRub={portfolioData.result.moneyStatistics.weekYield} yieldPercent={portfolioData.result.moneyStatistics.weekYieldPercent} />
                        <LifePortfolioYieldMetric title={"День"} text={"День"} yieldRub={portfolioData.result.moneyStatistics.dayYield} yieldPercent={portfolioData.result.moneyStatistics.dayYieldPercent} />
                    </div>                              
                </div>
                <div>Капитал</div>
                <div className='horizontal-container'>
                    <div className='life-portfolio-container'>
                        <LifePortfolioEquityDiagram series={portfolioData.result.moneyStatistics.equitySeries}/>
                    </div>               
                </div>                      
                <div>Состав</div>
                <div className='horizontal-container'>
                    <div className='life-portfolio-border-style life-portfolio-number'>№</div>
                    <div className='life-portfolio-border-style' style={{width: 26}}></div>
                    <div className='life-portfolio-border-style life-portfolio-ticker'>Тикер</div>
                    <div className='life-portfolio-border-style life-portfolio-name'>Наименование</div> 
                    <div className='life-portfolio-border-style life-portfolio-sector'>Сектор</div> 
                    <div className='life-portfolio-border-style life-portfolio-price'>Цена, руб.</div>
                    <div className='life-portfolio-border-style life-portfolio-yield'>
                        <div>Див. доход., %</div>
                        <div className='sort-button-container'>
                            <button className='btn btn-outline-dark sort-button'
                                onClick={() => {
                                    dispatch(fetchOrderField('Yield'))
                                    dispatch(sagaShareLifePortfolioPositionList())
                                }}><div className='sort-button-text'>Сорт.</div></button>
                        </div>
                    </div>                   
                    <div className='life-portfolio-border-style life-portfolio-percent'>
                        <div>Доля (расч.), %</div>
                        <div className='sort-button-container'>
                            <button className='btn btn-outline-dark sort-button'
                                onClick={() => {
                                    dispatch(fetchOrderField('Percent'))
                                    dispatch(sagaShareLifePortfolioPositionList())
                                }}><div className='sort-button-text'>Сорт.</div></button>
                        </div>
                    </div>
                    <div className='life-portfolio-border-style life-portfolio-delta-percent-text'>
                        <div>Изм., %</div>
                        <div className='sort-button-container'>
                            <button className='btn btn-outline-dark sort-button'
                                onClick={() => {
                                    dispatch(fetchOrderField('DeltaPercent'))
                                    dispatch(sagaShareLifePortfolioPositionList())
                                }}><div className='sort-button-text'>Сорт.</div></button>
                        </div>                        
                    </div>    
                    <div className='life-portfolio-border-style life-portfolio-month-delta'>Мес. изм., %</div>                 
                    <div className='life-portfolio-border-style life-portfolio-recommendation'>Рекоменд.</div>
                    <div className='life-portfolio-border-style life-portfolio-size'>Кол-во (расч.), шт</div>
                    <div className='life-portfolio-border-style life-portfolio-life-size'>Кол-во (реал.), шт</div>
                    <div className='life-portfolio-border-style life-portfolio-delta-text'>Изм., шт</div>
                    <div className='life-portfolio-border-style life-portfolio-cost'>Стоимость (расч.), руб</div>
                </div>
                {
                    portfolioData.result.portfolioPositions.map((portfolioPosition) => (
                        <div className='horizontal-container'>
                            <div className='life-portfolio-border-style life-portfolio-number' style={{backgroundColor: portfolioPosition.colorFill}}>{portfolioPosition.number}</div>
                            <div className='life-portfolio-border-style'><Ticker value={portfolioPosition.ticker} width={24} height={24} /></div>
                            <div className='life-portfolio-border-style life-portfolio-ticker' style={{backgroundColor: portfolioPosition.colorFill}}>{portfolioPosition.ticker}</div>                            
                            <div className='life-portfolio-border-style life-portfolio-name' style={{backgroundColor: portfolioPosition.colorFill}}>{portfolioPosition.name}</div>    
                            <div className='life-portfolio-border-style life-portfolio-sector' style={{backgroundColor: portfolioPosition.colorFill}}>{portfolioPosition.sector}</div>    
                            <div className='life-portfolio-border-style life-portfolio-price' style={{backgroundColor: portfolioPosition.colorFill}}>{`${formatNumber(portfolioPosition.price)} руб`}</div>
                            <div className='life-portfolio-border-style life-portfolio-yield' style={{backgroundColor: portfolioPosition.colorFill}}>{`${formatNumber(portfolioPosition.yield)} %`}</div>                                                        
                            <div className='life-portfolio-border-style life-portfolio-percent' style={{backgroundColor: portfolioPosition.colorFill}}>{`${formatNumber(portfolioPosition.percent)} %`}</div>  
                            <div className='life-portfolio-border-style life-portfolio-delta-percent-text' style={{backgroundColor: portfolioPosition.colorFill}}>{portfolioPosition.deltaPercentText}</div>                              
                            <div className='life-portfolio-border-style life-portfolio-month-delta' style={{backgroundColor: portfolioPosition.colorFill, color: textColor(portfolioPosition.monthDeltaPercent)}}>{`${formatNumber(portfolioPosition.monthDeltaPercent)} %`}</div>  
                            <div className='life-portfolio-border-style life-portfolio-recommendation' style={{backgroundColor: portfolioPosition.colorFill}}>{portfolioPosition.recommendation}</div>  
                            <div className='life-portfolio-border-style life-portfolio-size' style={{backgroundColor: portfolioPosition.colorFill}}>{`${formatNumber(portfolioPosition.size)} шт`}</div>  
                            <div 
                                className='life-portfolio-border-style life-portfolio-life-size' 
                                style={{backgroundColor: portfolioPosition.colorFill}}
                                onDoubleClick={() => {
                                    dispatch(fetchCurrentPortfolioPosition({ ticker: portfolioPosition.ticker, size: portfolioPosition.lifeSize }))
                                    dispatch(showEditPortfolioPositionModal())
                                }}
                                >{`${formatNumber(portfolioPosition.lifeSize)} шт`}</div>  
                            <div className='life-portfolio-border-style life-portfolio-delta-text' style={{backgroundColor: portfolioPosition.colorFill}}>{portfolioPosition.deltaText}</div>  
                            <div className='life-portfolio-border-style life-portfolio-cost' style={{backgroundColor: portfolioPosition.colorFill}}>{`${formatNumber(portfolioPosition.cost)} руб`}</div>  
                        </div>
                    ))
                }
            </div>
        }
        <EditSizePortfolioPositionModal />
        </React.Fragment>                
    )
}