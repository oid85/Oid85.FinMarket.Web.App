import React from 'react'
import { useSelector } from 'react-redux'
import 'react-tabs/style/react-tabs.css'
import { Alert } from '../../Alert/Alert'
import { CompareSma } from '../../CompareSma/CompareSma'
import '../styles.css'

export const CompareSmaScreen = () => {
    const alert = useSelector(state => state.app.alert)

    return (
        <React.Fragment>            
            {alert && <Alert text={alert} />}
            <div>
                <div className='horizontal-container'>
                    <CompareSma />
                </div>
            </div>            
        </React.Fragment>
    )    
}
