
import { Suspense } from 'react'
import './App.css'
import Users from './component/Users'


const userpromise = fetch("http://localhost:4000/users")
.then(res=>res.json())

function App() {
  

  return (
    <>
      
      <Suspense fallback={<p>loding...</p>}>
        <Users userpromise={userpromise}></Users>
      </Suspense>
    </>
  );
}

export default App
