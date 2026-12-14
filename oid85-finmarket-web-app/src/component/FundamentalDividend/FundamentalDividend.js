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
            <div className='horizontal-container'>                
 
            </div>
        }
        <EditFundamentalParameterModal />
        </React.Fragment>                
    )
}