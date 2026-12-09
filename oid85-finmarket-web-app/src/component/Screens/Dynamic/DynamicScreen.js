import React from 'react'
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs'
import { useSelector } from 'react-redux'
import 'react-tabs/style/react-tabs.css'
import { Alert } from '../../Alert/Alert'
import '../styles.css'
import { TrendDynamicScreen } from './TrendDynamicScreen'
import { WeekTrendDeltaScreen } from './WeekTrendDeltaScreen'

export const DynamicScreen = () => {
    const alert = useSelector(state => state.app.alert)

    return (
        <React.Fragment>            
            {alert && <Alert text={alert} />}
            <Tabs>
                <TabList>
                    <Tab title='Динамика по дням'>Дни</Tab>
                    <Tab title='Динамика по неделям'>Нед.</Tab>
                </TabList>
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
