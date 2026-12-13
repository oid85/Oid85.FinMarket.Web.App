import React from 'react'
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs'
import { useSelector } from 'react-redux'
import 'react-tabs/style/react-tabs.css'
import { Alert } from '../../Alert/Alert'
import '../styles.css'
import { TrendDynamicScreen } from './TrendDynamicScreen'
import { WeekTrendDeltaScreen } from './WeekTrendDeltaScreen'
import { CompareBenchmarkScreen } from './CompareBenchmarkScreen'

export const DynamicScreen = () => {
    const alert = useSelector(state => state.app.alert)

    return (
        <React.Fragment>            
            {alert && <Alert text={alert} />}
            <Tabs>
                <TabList>
                    <Tab title='Динамика по дням'>Дни</Tab>
                    <Tab title='Динамика по неделям'>Нед.</Tab>
                    <Tab title='Сравнение с индексом'>Срав.</Tab>
                </TabList>
                <TabPanel>
                    <TrendDynamicScreen />                                        
                </TabPanel>    
                <TabPanel>
                    <WeekTrendDeltaScreen />
                </TabPanel>    
                <TabPanel>
                    <CompareBenchmarkScreen />
                </TabPanel>                                                                                                                                                 
            </Tabs>
        </React.Fragment>
    )     
}
