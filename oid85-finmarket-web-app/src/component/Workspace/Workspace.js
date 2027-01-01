import React from 'react'
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs'
import { useSelector } from 'react-redux'
import 'react-tabs/style/react-tabs.css'
import { Alert } from '../Alert/Alert'
import { DynamicScreen } from '../Screens/Dynamic/DynamicScreen'
import { LifePortfolioScreen } from '../Screens/LifePortfolio/LifePortfolioScreen'
import { FundamentalScreen } from '../Screens/FundamentalScreen'
import { PortfolioBacktestScreen } from '../Screens/PortfolioBacktestScreen'
import { AlgoScreen } from '../Screens/AlgoScreen'
import { MomentumScreen } from '../Screens/MomentumScreen'
import { FollowTrendScreen } from '../Screens/FollowTrendScreen'
import { StatArbitrageScreen } from '../Screens/StatArbitrageScreen'
import { MacroScreen } from '../Screens/MacroScreen'
import { SummaryScreen } from '../Screens/SummaryScreen'

export const Workspace = () => {
    const alert = useSelector(state => state.app.alert)

    return (
        <React.Fragment>            
            {alert && <Alert text={alert} />}
            <Tabs>
                <TabList>
                    <Tab title='Сводный экран'>Сводный экран</Tab>
                    <Tab title='Портфель Life'>Портфель Life</Tab>
                    <Tab title='Динамика'>Динамика</Tab>                    
                    <Tab title='Моментум'>Моментум</Tab>
					<Tab title='Тренд. след.'>Тренд. след.</Tab>                    
                    <Tab title='Фундаментал'>Фундаментал</Tab>                                                            
                    <Tab title='Бектест портфеля'>Бэктест</Tab>
                    <Tab hidden title='Алго'>Алго</Tab>
                    <Tab hidden title='Статистический арбитраж'>Стат. арбитраж</Tab>
                    <Tab title='Макро'>Макро</Tab>
                </TabList>
                <TabPanel>
                    <SummaryScreen />                    
                </TabPanel>      
                <TabPanel>
                    <LifePortfolioScreen />
                </TabPanel>                            
                <TabPanel>
                    <DynamicScreen />                    
                </TabPanel>  
                <TabPanel>
                    <MomentumScreen />
                </TabPanel>   
                <TabPanel>
                    <FollowTrendScreen />
                </TabPanel>                                                                                                       
                <TabPanel>
                    <FundamentalScreen />
                </TabPanel>                                                                                                                                                                             
                <TabPanel>
                    <PortfolioBacktestScreen />
                </TabPanel>          
                <TabPanel hidden>
                    <AlgoScreen />
                </TabPanel>   
                <TabPanel hidden>
                    <StatArbitrageScreen />
                </TabPanel>  
                <TabPanel>
                    <MacroScreen />
                </TabPanel>                                                                                                                               
            </Tabs>
        </React.Fragment>
    )    
}
