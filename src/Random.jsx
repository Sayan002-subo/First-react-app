function Random() {

  let randnum = Math.random() * 100
  return <h1 style={{'background-color': 'skyblue'}}>Random Number is: {Math.round(randnum)}</h1>
}

export default Random;