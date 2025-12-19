// npm i @emailjs/browser
import React, { Suspense, useRef, useState } from 'react'
import  emailjs from '@emailjs/browser'
import Loader from '../components/Loader'
import {Canvas} from '@react-three/fiber'
import Fox from '../models/Fox'
import Usealert from '../hooks/usealert'
import Alert from '../components/Alert'
function Contact() {
    const formRef=useRef(null)
    const [form,setForm]=useState({name:'',email:'',message:''});
    const [isLoading,setIsLoading]=useState(false)
    const [currentAnimation,setCurrentAnimation]=useState('idle');

   const {alert,showAlert,hideAlert}=Usealert()//custom hook

        const handleChange=(e)=>{
            setForm({...form,[e.target.name] : e.target.value})
        }
        const handleSubmit=(e)=>{
            e.preventDefault();
            setCurrentAnimation('hit')
            setIsLoading(true);
            console.log(form.name,form.email,form.message);
            
            // console.log(import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY);
            emailjs.send(
                import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
                { 
                    from_name: form.name,
                     to_name:"Harshit",
                     from_email:form.email,
                     email:'harshit2310079@akgec.ac.in',
                     message:form.message,
                },
                import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY,
                
            ).then(()=>{
                setIsLoading(false);

                showAlert({show:true,text:'Message sent successfully!',type:'success'})
                setTimeout(() => {
                    setCurrentAnimation('idle')
                    setForm({name:'',email:'',message:''})
                },[3000]);
                // alert('email sent please check...')
                
            }).catch((error)=>{
                setIsLoading(false);
                setCurrentAnimation('idle')
                showAlert({show:true,text:'Something wrong occur',type:'danger'})
                console.log(error);
                
            })
        }
        const handleFocus=()=>setCurrentAnimation('walk')
        const handleBlur=()=>setCurrentAnimation('idle')
    return (
        <section className='relative  lg:flex '>
            {alert.show && <Alert {...alert}/>}

             <div className='flex-1 min-w-[50%] flex flex-col  mt-6'>
                <h1 className='text-3xl font-bold mt-6  ml-7'> Get in Touch</h1>
                <form 
                className='w-full flex flex-col gap-7 mt-14 '
                onSubmit={handleSubmit}
                >
                
                    <label className='text-black-500 font-semibold  ml-7'>
                        Name 
                        <input type="text" name='name' className='border-2 w-89 lg:ml-23 p-3 rounded-2xl ml-4 ' placeholder='Jhon'
                               required value={form.name} onChange={handleChange}
                                onFocus={handleFocus} onBlur={handleBlur}
                        />
                    </label>
                    <label className='text-black-500 font-semibold ml-7'>
                        Email
                        <input type="text" name='email' className='border-2 w-89 lg:ml-23 p-3 rounded-2xl ml-3' placeholder='example@gmail.com'
                               required value={form.email} onChange={handleChange}
                                onFocus={handleFocus} onBlur={handleBlur}
                        />
                    </label>
                    <label className='text-black-500 font-semibold  lg:ml-6   ml-7'>
                        Your Message <br /><br/>
                        <textarea type="text" name='message' className='border-2 lg:w-89 w-89 h-40 lg:ml-34 rounded-2xl p-3 ml-11' placeholder='Write your thoughts and query....'
                               required rows={4} value={form.message} onChange={handleChange}
                                onFocus={handleFocus} onBlur={handleBlur} 
                        />
                    </label>
                    <button type='submit'  disabled={isLoading}
                    className='w-96  h-12 bg-blue-500 rounded-2xl mb-3.5 lg:ml-19'
                    onFocus={handleFocus}
                    onBlur={handleBlur}>{isLoading ? 'Sending...' : 'Send Message'}</button>
                </form>
             </div>
             <div className='lg:w-1/2 w-full lg:h-auto md:h-[550px] h-[350px]'>
                <Canvas camera={{
                    position:[5,0,0],
                    fov:75,
                    near:0.1,
                     far:1000
                    }}>
                      <directionalLight intensity={2.5} position={[1,0,1]}/>
                      <ambientLight intensity={1}/>
                    <Suspense fallback={<Loader/>}>
                        <Fox  
                        position={[0.5,0.35,0]}
                        rotation={[12.65,1.1,0]}
                        scale={[0.5,0.5,0.5]}
                        currentAnimation={currentAnimation}
                         />
                    </Suspense>
                </Canvas>
             </div>
        </section>
    )
}

export default Contact













// // npm i @emailjs/browser
// import React, { useRef, useState } from 'react'
// import  emailjs from '@emailjs/browser'
// function Contact() {
//     const formRef=useRef(null)
//     const [form,setForm]=useState({name:'',email:'',message:''});
//     const [isLoading,setIsLoading]=useState(false)
//         const handleChange=(e)=>{
//             setForm({...form,[e.target.name] : e.target.value})
//         }
//         const handleSubmit=(e)=>{
//             e.preventDefault();
//             setIsLoading(true);
//             console.log(form.name,form.email,form.message);
            
//             // console.log(import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY);
//             emailjs.send(
//                 import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
//                 import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
//                 { 
//                     from_name: form.name,
//                      to_name:"Harshit",
//                      from_email:form.email,
//                      email:'harshit2310079@akgec.ac.in',
//                      message:form.message,
//                 },
//                 import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY,
                
//             ).then(()=>{
//                 setIsLoading(false);
//                 alert('email sent please check...')
//             }).catch((error)=>{
//                 setIsLoading(false);
//                 console.log(error);
                
//             })
//         }
//         const handleFocus=()=>{}
//         const handleBlur=()=>{}
//     return (
//         <section className='relative flex lg:flex flex-col'>
//              <div className='flex-1 min-w-[50%] flex flex-col border-4 mt-6'>
//                 <h1 className='text-3xl font-bold mt-6 flex justify-center '> Get in Touch</h1>
//                 <form 
//                 className='w-full flex flex-col gap-7 mt-14 justify-center items-center'
//                 onSubmit={handleSubmit}
//                 >
                
//                     <label className='text-black-500 font-semibold  sm:ml-7 '>
//                         Name 
//                         <input type="text" name='name' className='border-2 w-89 lg:ml-23 p-3 rounded-2xl ' placeholder='Jhon'
//                                required value={form.name} onChange={handleChange}
//                                 onFocus={handleFocus} onBlur={handleBlur}
//                         />
//                     </label>
//                     <label className='text-black-500 font-semibold sm:ml-7'>
//                         Email
//                         <input type="text" name='email' className='border-2 w-89 lg:ml-23 p-3 rounded-2xl' placeholder='example@gmail.com'
//                                required value={form.email} onChange={handleChange}
//                                 onFocus={handleFocus} onBlur={handleBlur}
//                         />
//                     </label>
//                     <label className='text-black-500 font-semibold  lg:mr-10 '>
//                         Your Message <br />
//                         <textarea type="text" name='message' className='border-2 lg:w-89 w-89 h-40 lg:ml-45 rounded-2xl p-3 ' placeholder='Write your thoughts and query....'
//                                required rows={4} value={form.message} onChange={handleChange}
//                                 onFocus={handleFocus} onBlur={handleBlur} 
//                         />
//                     </label>
//                     <button type='submit'  disabled={isLoading}
//                     className='w-96  h-12 bg-blue-500 rounded-2xl mb-3.5'
//                     onFocus={handleFocus}
//                     onBlur={handleBlur}>{isLoading ? 'Sending...' : 'Send Message'}</button>
//                 </form>
//              </div>
//         </section>
//     )
// }

// export default Contact
