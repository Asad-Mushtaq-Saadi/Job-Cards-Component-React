import React from 'react'
import {Bookmark} from 'lucide-react'

const card = (props) => {
    return (
        <>
        
            <div className='jobCard'>
                <div className='top'>
                    <img src={props.logo} alt="" />
                    <button>Save <Bookmark size={18} color="#0000007d" strokeWidth={1} /></button>
                </div>
                <div className='center'>
                    <h2>{props.company} <span>{props.post}</span></h2>
                    <h1>{props.title}</h1>
                    <div className='tags'>
                        <button>{props.type}</button>
                        <button>{props.experience}</button>
                    </div>
                </div>
                <div className='bottom'>
                    <div>
                        <h1>{props.pay}</h1>
                        <p>{props.location}</p>
                    </div>
                    <button>Apply Now</button>
                </div>
            </div>
        </>
    )
}

export default card
