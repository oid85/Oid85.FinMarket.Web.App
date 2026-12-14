import React from 'react'
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs'
import { useSelector } from 'react-redux'
import 'react-tabs/style/react-tabs.css'
import { Alert } from '../Alert/Alert'
import { FundamentalParameterListScreen } from './FundamentalParameterListScreen'
import { FundamentalParameterCompanyScreen } from './FundamentalParameterCompanyScreen'
import { FundamentalRatingListScreen } from './FundamentalRatingListScreen'
import { FundamentalParameterSectorScreen } from './FundamentalParameterSectorScreen'
import { FundamentalDividendScreen } from './FundamentalDividendScreen'
import './styles.css'

export const FundamentalScreen = () => {
    const alert = useSelector(state => state.app.alert)

    return (
        <React.Fragment>            
            {alert && <Alert text={alert} />}
            <Tabs>
                <TabList>
                <Tab title='Фундаментальный рейтинг'>Рейтинг</Tab>
                <Tab title='Таблица фундаментальных данных'>Данные</Tab>
                <Tab title='Фундаментальные данные по компании'>Компании</Tab>                
                <Tab title='Фундаментальные данные по сектору'>Сектора</Tab>
                <Tab title='Дивиденды 2027'>Дивиденды 2027</Tab>
                </TabList>
                <TabPanel>
                    <FundamentalRatingListScreen />                    
                </TabPanel>                  
                <TabPanel>
                    <FundamentalParameterListScreen />                    
                </TabPanel>     
                <TabPanel>
                    <FundamentalParameterCompanyScreen />                    
                </TabPanel>       
                <TabPanel>
                    <FundamentalParameterSectorScreen />                    
                </TabPanel>   
                <TabPanel>
                    <FundamentalDividendScreen />                    
                </TabPanel>                                                                                                                                         
            </Tabs>
        </React.Fragment>
    )     
}
