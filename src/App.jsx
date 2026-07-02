import DisplayUser from './DisplayUser'
import AddUser from './AddUser';
import { useState } from 'react';


function App() {

  const [user,setUser] = useState('');


  return (
    <div>
      <AddUser setUser={setUser}/>

      <DisplayUser user={user}/>
      
    </div>
  );
}

export default App;
