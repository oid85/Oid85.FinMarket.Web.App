import React from 'react'
import { useSelector } from 'react-redux'
import 'react-tabs/style/react-tabs.css'
import { Alert } from '../../Alert/Alert'
import { CompareBenchmark } from '../../CompareBenchmark/CompareBenchmark'
import '../styles.css'

export const CompareBenchmarkScreen = () => {
    const alert = useSelector(state => state.app.alert)

    return (
        <React.Fragment>            
            {alert && <Alert text={alert} />}
            <div>
                <div className='horizontal-container'>
                    <CompareBenchmark />
                </div>
            </div>            
        </React.Fragment>
    )    
}
