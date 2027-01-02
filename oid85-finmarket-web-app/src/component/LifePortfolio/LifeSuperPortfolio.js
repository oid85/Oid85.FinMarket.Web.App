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
import { LifeSuperPortfolioTable } from './LifeSuperPortfolioTable'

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
                <div>
                    <div className='horizontal-container'>
                        <LifePortfolioEquityDiagram series={portfolioData.result.moneyStatistics.equitySeries}/>
                    </div>    
                    <div className='horizontal-container'>
                        <LifePortfolioEquityDiagram series={portfolioData.result.shareBondBalanceMoneyStatistics.equitySeries}/>
                        <LifeSuperPortfolioTable title={"Акции и облигации"} portfolios={portfolioData.result.shareBondBalancePortfolios}/>
                    </div>   
                    <div className='horizontal-container'>
                        <LifePortfolioEquityDiagram series={portfolioData.result.etfBalanceMoneyStatistics.equitySeries}/> 
                        <LifeSuperPortfolioTable title={"ETF"} portfolios={portfolioData.result.etfBalancePortfolios}/>
                    </div>   
                    <div className='horizontal-container'>
                        <LifePortfolioEquityDiagram series={portfolioData.result.algoBalanceMoneyStatistics.equitySeries}/> 
                        <LifeSuperPortfolioTable title={"Алгоритмы"} portfolios={portfolioData.result.algoBalancePortfolios}/>             
                    </div>
                </div>
            </div>
        }
        <EditWeightPortfolioPositionModal />
        </React.Fragment>                
    )
}