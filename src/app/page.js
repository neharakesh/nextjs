'use client';
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router= useRouter();
  /*const [name,setName] = useState("Neha");
  const apple=() =>{
    setName("Updated Sneha");
  }
  

  

  function InnerComponent() {
    return (<div>
      Inner Component
    </div>
    );
  }
*/

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className="mb-8 text-5xl font-extrabold leading-tight text-black dark:text-white sm:text-6xl">
          Welcome to <span className="text-blue-600">Next.js!</span>
          
          <User name="Neha"/>
        </h1>


      {/*}
        <h1>Events functiob state {name} </h1>

          <button onClick={()=>apple()} className="mt-4 rounded bg-blue-500 px-4 py-2 font-semibold text-white hover:bg-blue-600">Click Me</button>
          <InnerComponent/>*/}
          <button className="bg-blue-800" onClick={()=>router.push("/login")}>next page</button> 
      </main>
    </div>
  );
}


const User = (props) => {
  return (
    <div>
      User Component - {props.name}
    </div>
  )
}