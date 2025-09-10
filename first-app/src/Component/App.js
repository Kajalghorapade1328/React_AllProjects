import React from 'react';
import './App.css';
import DisplayItem from './Component/DisplayItem';
import Hello from './Component/Hello';
import Classcom from './Component/Classcom';
import Counter from './Component/Counter';
import TypesExample from './Component/Bootstrap';
import ShapeExample from './Component/ShapeExample';
import Statehook from './Component/Statehook';
import Student from './Component/Student';
import StudentForm from './Component/StudentForm';
import Effecthook from './Component/Effecthook';
import Hookeffect from './Component/Hookeffect';
import Welcome from './Component/Welcome';
export const UserContext=React.createContext();
//import ObjectAsState from './Component/ObjectAsState';
const item={
  ino:100,
  inm:'computer',
  rate:2000
}
const employees=[
  {id:1,name:"kajal",country:"India"},
  {id:2,name:"pooja",country:"Amerika"},
  {id:3,name:"Ashvini",country:"Canada"},
  {id:4,name:"Sonali",country:"Egipt"},
];
function App(){
  return(
    <div className='App'>

<h1>Welcome</h1>
<DisplayItem employees={employees}></DisplayItem>
{/*props */}
{/* {<Hello nm="kajal" addr="Mumbai">} */}
  Welcome To props
  <button>Click</button>
<Hello item={item}/>
<Classcom nm="kajal" addr="satara"></Classcom>
<UserContext.Provider value="kajal">
<Counter></Counter>
<TypesExample/>
<ShapeExample/>
<Statehook/>
{/* <ObjectAsState/> */}
<Student/>
<StudentForm/>
<Effecthook/>
<Hookeffect/>

<Welcome/>

</UserContext.Provider>
    </div>

  );

}
export default App;