import React from 'react';
import Carousel from '../components/Carousel';


import Card from '../components/Card';


function Projects(){

    return (
        <>
        <div className={'bg-blue-400'}>

        <div className={'w-1/2 h-400 m-auto'}>{/*{'flex flex-col gap-y-4 md:grid md:grid-rows-2 md:grid-flow-col md:gap-4 p-4'}>*/}
            <Carousel />
           {/*{projects.map((item) => (

                <Card
                    key={item.id}
                    title={item.title}
                    url={item.link}
                    description={item.details.map((description,index) => (
                        <li key={index}>{description.info}</li>
                        ))}
                />
                    ))}*/}
           </div>
        </div>
        </>
        )
}
export default Projects;