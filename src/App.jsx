import React from 'react'

const App = () => {
  // localStorage.clear();
  // sessionStorage.clear();
  localStorage.setItem('name', 'UTKARSH');
  const name =localStorage.getItem('name');
  console.log(name);
  localStorage.removeItem('name');
  const arr = {
    username:'Utkarsh',
    age:18,

  }
  localStorage.setItem('arr', JSON.stringify(arr));
  return (
    <div>
      aPP
    </div>
  )
}

export default App
