import React from 'react'
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs'
import { useSelector } from 'react-redux'
import 'react-tabs/style/react-tabs.css'
import { Alert } from '../../Alert/Alert'
import '../styles.css'
import { TrendDynamicScreen } from './TrendDynamicScreen'
import { WeekTrendDeltaScreen } from './WeekTrendDeltaScreen'
import { CompareBenchmarkScreen } from './CompareBenchmarkScreen'
import { CompareSmaScreen } from './CompareSmaScreen'

export const DynamicScreen = () => {
    const alert = useSelector(state => state.app.alert)

    return (
        <React.Fragment>            
            {alert && <Alert text={alert} />}
            <Tabs>
                <TabList>
                    <Tab title='Сравнение с индексом'>Сравнение с индексом</Tab>
					<Tab title='Сравнение с SMA 200'>Сравнение с SMA 200</Tab>
                    <Tab title='Динамика по дням'>Динамика по дням</Tab>
                    <Tab title='Динамика по неделям'>Динамика по неделям</Tab>                    
                </TabList>
                <TabPanel>
                    <CompareBenchmarkScreen />
                </TabPanel>  
                <TabPanel>
                    <CompareSmaScreen />
                </TabPanel>
                <TabPanel>
                    <TrendDynamicScreen />                                        
                </TabPanel>    
                <TabPanel>
                    <WeekTrendDeltaScreen />
                </TabPanel>
            </Tabs>
        </React.Fragment>
    )     
}
