import React from 'react'
import { useSelector } from 'react-redux'
import 'react-tabs/style/react-tabs.css'
import { Alert } from '../../Alert/Alert'
import { ShareMomentumLifePortfolio } from '../../LifePortfolio/ShareMomentumLifePortfolio'
import '../styles.css'

export const ShareMomentumLifePortfolioScreen = () => {
    const alert = useSelector(state => state.app.alert)

    return (
        <React.Fragment>            
            {alert && <Alert text={alert} />}
            <div>
                <div className='horizontal-container'>
                    <ShareMomentumLifePortfolio />
                </div>
            </div>            
        </React.Fragment>
    )    
}
