function Hello() {

  let myName = 'Sayan';
  let number = 455;
  let fullName = () =>{
    return 'Sayan Mondal';
  }

  return <h3>
    Hello This is the future speaking. I am {myName}<br></br>
    Message Number is {number}. My Name is {fullName()}
  </h3>
}

export default Hello;