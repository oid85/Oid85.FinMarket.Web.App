import React from 'react'
import { useSelector } from 'react-redux'
import 'react-tabs/style/react-tabs.css'
import { Alert } from '../../Alert/Alert'
import { ShareFollowTrendLifePortfolio } from '../../LifePortfolio/ShareFollowTrendLifePortfolio'
import '../styles.css'

export const ShareFollowTrendLifePortfolioScreen = () => {
    const alert = useSelector(state => state.app.alert)

    return (
        <React.Fragment>            
            {alert && <Alert text={alert} />}
            <div>
                <div className='horizontal-container'>
                    <ShareFollowTrendLifePortfolio />
                </div>
            </div>            
        </React.Fragment>
    )    
}
