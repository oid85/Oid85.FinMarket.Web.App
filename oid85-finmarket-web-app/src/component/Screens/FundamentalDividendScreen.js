import React from 'react'
import { useSelector } from 'react-redux'
import 'react-tabs/style/react-tabs.css'
import { Alert } from '../Alert/Alert'
import { FundamentalDividend } from '../FundamentalDividend/FundamentalDividend'
import './styles.css'

export const FundamentalDividendScreen = () => {
    const alert = useSelector(state => state.app.alert)

    return (
        <React.Fragment>            
            {alert && <Alert text={alert} />}
            <div>
                <div className='horizontal-container'>
                    <FundamentalDividend />
                </div>
            </div>            
        </React.Fragment>
    )    
}
