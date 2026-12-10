import React from 'react'
import { Area, Bar, CartesianGrid, ComposedChart, Legend, Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts';
import './styles.css'

export const MomentumDeltaPriceDiagram = ({series}) => {    
    return (
        <React.Fragment>          
            <div className='follow-trend-diagram'> 
            <div>{series[0].name}</div>           
            <ComposedChart                                    
                data={series}
                height={150}
                width={250}
            >        
                <XAxis hide={true} dataKey="date" type="category" allowDuplicatedCategory={false} />         
                <YAxis hide={true} domain={['auto', 'auto']}/>                
                {
                    series[0]
                    ? 
                    <Area                                         
                        type="monotone"
                        dataKey="value" 
                        data={series[0].data} 
                        name={series[0].name} 
                        key={series[0].name} 
                        stroke={series[0].color}
                        fill={series[0].colorFill}
                        strokeWidth={2}
                        dot={true}
                        />
                    :
                    <div></div>
                }
                <Tooltip itemSorter={(item) => { return (item.value) * -1 }}/>
            </ComposedChart>
            </div>
        </React.Fragment>                
    )
}