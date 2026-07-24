import { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import ClassList from './components/ClassList.jsx'
import Footer from './components/Footer.jsx'

function App(){
    const [classes, setClasses] = useState([
        { id: 1, name: "Morning Yoga", trainer: "Liyabona Diamond", slots: 3 },
        { id: 2, name: "HIT Blast", trainer: "Zintle Hlubi", slots: 5 },
        { id: 3, name: "Spin Class", trainer: "Esihle Ningi", slots: 0 },
        { id: 4, name: "Boxing Basics", trainer: "Alive Ndzima", slots: 2 },
    ]);

    useEffect(() => {
        console.log("Class bookings updated.");
    }, [classes]);

    function handleBooking(id){
        setClasses(
            classes.map((fitnessClass) => {
                if(fitnessClass.id === id && fitnessClass.slots > 0){
                    return { ...fitnessClass, slots: fitnessClass.slots - 1 };
                }
                return fitnessClass;
            })
        );
    }

    return(
        <div className="container">
            <Header/>
            <ClassList classes={classes} onBook={handleBooking}/>
            <Footer/>
        </div>
    )
}
export default App
