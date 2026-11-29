import React from 'react'
import { Area, Bar, CartesianGrid, ComposedChart, Legend, Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts';
import './styles.css'

export const FollowTrendPriceDiagram = ({series}) => {    
    return (
        <React.Fragment>          
            <div className='follow-trend-diagram'>
            <div>{series.name}</div>
            <ComposedChart                                    
                data={series}
                height={100}
                width={200}
            >        
                <XAxis hide={true} dataKey="date" type="category" allowDuplicatedCategory={false} />         
                <YAxis hide={true} domain={['auto', 'auto']}/>
                {
                    series
                    ? 
                    <Area 
                        type="monotone"
                        dataKey="value" 
                        data={series.data} 
                        name={series.name} 
                        key={series.name} 
                        stroke={series.color}
                        fill={series.colorFill}
                        strokeWidth={1}
                        dot={false}
                        />
                    :
                    <div></div>
                }                                          
            </ComposedChart>
            </div>
        </React.Fragment>                
    )
}