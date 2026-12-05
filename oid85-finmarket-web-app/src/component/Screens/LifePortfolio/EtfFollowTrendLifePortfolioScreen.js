import React from 'react'
import { useSelector } from 'react-redux'
import 'react-tabs/style/react-tabs.css'
import { Alert } from '../../Alert/Alert'
import { EtfFollowTrendLifePortfolio } from '../../LifePortfolio/EtfFollowTrendLifePortfolio'
import '../styles.css'

export const EtfFollowTrendLifePortfolioScreen = () => {
    const alert = useSelector(state => state.app.alert)

    return (
        <React.Fragment>            
            {alert && <Alert text={alert} />}
            <div>
                <div className='horizontal-container'>
                    <EtfFollowTrendLifePortfolio />
                </div>
            </div>            
        </React.Fragment>
    )    
}
