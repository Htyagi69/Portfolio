//custom hook only returns objects ,array
import React ,{useState} from 'react'

function Usealert() {
 const [alert,setAlert]=useState({show:false,text:'',type:'danger'})
 const showAlert=({text,type='danger'})=>setAlert({
    show:true,
    text,
    type
 })
 const hideAlert=()=>setAlert({
    show:true,
    text:'',
    type
 })
    return {alert,showAlert,hideAlert};
}

export default Usealert
