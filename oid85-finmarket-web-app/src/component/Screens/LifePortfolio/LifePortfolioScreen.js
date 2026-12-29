import React from 'react'
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs'
import { useSelector } from 'react-redux'
import 'react-tabs/style/react-tabs.css'
import { Alert } from '../../Alert/Alert'
import '../styles.css'
import { ShareLifePortfolioScreen } from './ShareLifePortfolioScreen'
import { ShareMomentumLifePortfolioScreen } from './ShareMomentumLifePortfolioScreen'
import { ShareFollowTrendLifePortfolioScreen } from './ShareFollowTrendLifePortfolioScreen'
import { BondLifePortfolioScreen } from './BondLifePortfolioScreen'
import { EtfFollowTrendLifePortfolioScreen } from './EtfFollowTrendLifePortfolioScreen'
import { SevenEtfLifePortfolioScreen } from './SevenEtfLifePortfolioScreen'
import { ThreeEtfLifePortfolioScreen } from './ThreeEtfLifePortfolioScreen'
import { LifeSuperPortfolioScreen } from './LifeSuperPortfolioScreen'

export const LifePortfolioScreen = () => {
    const alert = useSelector(state => state.app.alert)

    return (
        <React.Fragment>            
            {alert && <Alert text={alert} />}
            <Tabs>
                <TabList>
                <Tab title='Суперпортфель'>Суперпортфель</Tab>
                <Tab title='Облигации Колесо (Т)'>Облигации Колесо (Т)</Tab>
                <Tab title='Акции Баланс (А)'>Акции Баланс (А)</Tab>
                <Tab title='Акции Моментум (Ф)'>Акции Моментум (Ф)</Tab>
                <Tab title='Акции Следование тренду (Ф)'>Акции Следование тренду (Ф)</Tab>
                <Tab title='ETF Следование тренду (Т)'>ETF Следование тренду (Т)</Tab>
                <Tab title='ETF Баланс (Т)'>ETF Баланс (Т)</Tab>
                <Tab title='ETF Баланс (Ф)'>ETF Баланс (Ф)</Tab>
                </TabList>
                <TabPanel>
                    <LifeSuperPortfolioScreen />
                </TabPanel>                   
                <TabPanel>
                    <BondLifePortfolioScreen />
                </TabPanel>                 
                <TabPanel>
                    <ShareLifePortfolioScreen />
                </TabPanel>  
                <TabPanel>
                    <ShareMomentumLifePortfolioScreen />
                </TabPanel>  
                <TabPanel>
                    <ShareFollowTrendLifePortfolioScreen />
                </TabPanel>    
                <TabPanel>
                    <EtfFollowTrendLifePortfolioScreen />
                </TabPanel>                                               
                <TabPanel>
                    <SevenEtfLifePortfolioScreen />
                </TabPanel> 
                <TabPanel>
                    <ThreeEtfLifePortfolioScreen />
                </TabPanel>                                                                                                                                                           
            </Tabs>
        </React.Fragment>
    )     
}
