import React, { useEffect } from 'react'
import {useDispatch, useSelector} from 'react-redux'
import { sagaSummary } from '../../redux/actions/summaryActions'
import {Calendar} from '../Calendar/Calendar'
import Loader from '../Loader/Loader'
import { Ticker } from '../Ticker/Ticker'
import './styles.css'

export const Summary = () => {
    
    const dispatch = useDispatch()
    const loading = useSelector(state => state.app.loading)
    const summaryData = useSelector(state => state.summary.summaryData)

    useEffect(() => {
        dispatch(sagaSummary())
    }, [])

    return (
        <React.Fragment>
        {
            !summaryData.result || loading
            ? <Loader/>
            :
            <div>
                Summary
            </div>       
        }
        </React.Fragment>                
    )
}