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
                    <div className='fundamental-dividend-border-style' style={{width: 24}}></div>
                    <div className='fundamental-dividend-border-style fundamental-dividend-ticker'>Тикер</div>
                    <div className='fundamental-dividend-border-style fundamental-dividend-name'>Наименование</div>
                    <div className='fundamental-dividend-border-style fundamental-dividend-sum'>Сумма, руб.</div>
                    <div className='fundamental-dividend-border-style fundamental-dividend-yield'>ДД, %</div>
                    <div className='fundamental-dividend-border-style fundamental-dividend-url'>Url</div>                            
                </div>
                {
                    fundamentalDividendListData.result.items.map((item) => (
                        <div className='horizontal-container'>
                            <div className='fundamental-dividend-border-style fundamental-dividend-number' style={{backgroundColor: item.colorFill}}>{item.number}</div>
                            <div className='fundamental-dividend-border-style'><Ticker value={item.ticker} width={22} height={22} /></div>
                            <div className='fundamental-dividend-border-style fundamental-dividend-ticker' style={{backgroundColor: item.colorFill}}>{item.ticker}</div>
                            <div className='fundamental-dividend-border-style fundamental-dividend-name' style={{backgroundColor: item.colorFill}}>{item.name}</div>
                            <div className='fundamental-dividend-border-style fundamental-dividend-sum' style={{backgroundColor: item.colorFill}}>{`${item.sum} руб.`}</div>
                            <div className='fundamental-dividend-border-style fundamental-dividend-yield' style={{backgroundColor: item.colorFill}}>{`${item.yield} %`}</div>
                            <div className='fundamental-dividend-border-style fundamental-dividend-url' style={{backgroundColor: item.colorFill}}>{item.url}</div>                            
                        </div>
                    ))
                }   
            </div>
        }
        <EditFundamentalParameterModal />
        </React.Fragment>                
    )
}