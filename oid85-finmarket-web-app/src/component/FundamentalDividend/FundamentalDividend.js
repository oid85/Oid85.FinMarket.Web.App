import React, { useEffect } from 'react'
import {useDispatch, useSelector} from 'react-redux'
import { 
    sagaFundamentalDividendList, 
    fetchCurrentFundamentalParameter, 
    showEditFundamentalParameterModal
} from '../../redux/actions/fundamentalParameterActions'
import Loader from '../Loader/Loader'
import 'bootstrap/dist/css/bootstrap.css'
import './styles.css'
import { EditFundamentalParameterModal } from './EditFundamentalParameterModal'
import { CONSTANTS } from '../../constants'
import {Ticker} from '../Ticker/Ticker'

export const FundamentalDividend = () => {
    
    const dispatch = useDispatch()
    const loading = useSelector(state => state.app.loading)
    const fundamentalDividendListData = useSelector(state => state.fundamentalParameter.fundamentalDividendListData)

    useEffect(() => {
        dispatch(sagaFundamentalDividendList())
    }, [])

    return (
        <React.Fragment>
        {
            !fundamentalDividendListData.result || loading
            ? <Loader/>
            :
            <div className='fundamental-dividend-container'>          
                 <div>Дивиденды 2027</div>
                <div className='horizontal-container'>
                    <div className='fundamental-dividend-border-style fundamental-dividend-number'>№</div>
                    <div className='fundamental-dividend-border-style' style={{width: 23}}></div>
                    <div className='fundamental-dividend-border-style fundamental-dividend-ticker'>Тикер</div>
                    <div className='fundamental-dividend-border-style fundamental-dividend-name'>Наименование</div>
                    <div className='fundamental-dividend-border-style fundamental-dividend-sum'>Сумма, руб.</div>
                    <div className='fundamental-dividend-border-style fundamental-dividend-yield'>ДД, %</div>
                    <div className='fundamental-dividend-border-style fundamental-dividend-url'>Источник</div>                            
                </div>
                {
                    fundamentalDividendListData.result.items.map((dividend) => (
                        <div className='horizontal-container'>
                            <div className='fundamental-dividend-border-style fundamental-dividend-number' style={{backgroundColor: dividend.colorFill}}>{dividend.number}</div>
                            <div className='fundamental-dividend-border-style'><Ticker value={dividend.ticker} width={21} height={21} /></div>
                            <div className='fundamental-dividend-border-style fundamental-dividend-ticker' style={{backgroundColor: dividend.colorFill}}>{dividend.ticker}</div>
                            <div className='fundamental-dividend-border-style fundamental-dividend-name' style={{backgroundColor: dividend.colorFill}}>{dividend.name}</div>
                            <div 
                                className='fundamental-dividend-border-style fundamental-dividend-sum' 
                                style={{backgroundColor: dividend.colorFill}}
                                onDoubleClick={() => {
                                    dispatch(fetchCurrentFundamentalParameter({ ticker: dividend.ticker, type: 'Dividend', period: '2027', value: dividend.sum }))
                                    dispatch(showEditFundamentalParameterModal())
                                }}>{`${dividend.sum} руб.`}</div>
                            <div className='fundamental-dividend-border-style fundamental-dividend-yield' style={{backgroundColor: dividend.colorFill}}>{`${dividend.yield} %`}</div>
                            <div className='fundamental-dividend-border-style fundamental-dividend-url' style={{backgroundColor: dividend.colorFill}}>{dividend.url}</div>                            
                        </div>
                    ))
                }   
            </div>
        }
        <EditFundamentalParameterModal />
        </React.Fragment>                
    )
}