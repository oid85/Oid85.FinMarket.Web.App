import React, { useEffect } from 'react'
import {useDispatch, useSelector} from 'react-redux'
import { sagaCompareSma } from '../../redux/actions/compareSmaActions'
import {Calendar} from '../Calendar/Calendar'
import Loader from '../Loader/Loader'
import { Ticker } from '../Ticker/Ticker'
import './styles.css'

export const CompareSma = () => {
    
    const dispatch = useDispatch()
    const loading = useSelector(state => state.app.loading)
    const compareSmaData = useSelector(state => state.compareSma.compareSmaData)

    useEffect(() => {
        dispatch(sagaCompareSma())
    }, [])

    return (
        <React.Fragment>
        {
            !compareSmaData.result || loading
            ? <Loader/>
            :
            <div>
                                            
            </div>       
        }
        </React.Fragment>                
    )
}