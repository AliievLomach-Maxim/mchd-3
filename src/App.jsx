import { useState } from 'react'
// import db from '../posts.db.json'
// import PostCard from './components/PostCard/PostCard'
// import Navigation from './components/Navigation/Navigation'

// const App = () => {
//   const [page, setPage] = useState(1)

//   const handleIncrement = () => {
//     setPage(page + 1)
//   }

//   const handleDecrement = () => {
//     setPage(page - 1)
//   }

//   const currentPost = db[page - 1]

//   return (
//     <div>
//       <Navigation
//         page={page}
//         onPrev={handleDecrement}
//         onNext={handleIncrement}
//         maxPages={db.length}
//       />
//       <hr />
//       <PostCard post={currentPost} />
//     </div>
//   )
// }

// export default App

// const CounterButton = ({ children }) => {
//   const [counter, setCounter] = useState(100)

//   const handleClick = () => {
//     setCounter(counter + 1)
//   }

//   return (
//     <button onClick={() => handleClick()}>
//       {children}: {counter}
//     </button>
//   )
// }
const CounterButton = ({ children, value, onChangeCLicks }) => {
  return (
    <button onClick={() => onChangeCLicks()}>
      {children}: {value}
    </button>
  )
}

const App = () => {
  const [countersState, setCountersState] = useState({
    counter1: 0,
    counter2: 0,
  })

  const handleClick = (keyName) => {
    setCountersState({
      ...countersState,
      [keyName]: countersState[keyName] + 1,
    })
  }

  // const handleClick1 = () => {
  //   setCountersState({
  //     ...countersState,
  //     counter1: countersState.counter1 + 1,
  //   })
  // }

  // const handleClick2 = () => {
  //   setCountersState({
  //     ...countersState,
  //     counter2: countersState.counter2 + 1,
  //   })
  // }

  return (
    <>
      <CounterButton value={countersState.counter1} onChangeCLicks={() => handleClick('counter1')}>
        Click 1
      </CounterButton>
      <CounterButton value={countersState.counter2} onChangeCLicks={() => handleClick('counter2')}>
        Click 2
      </CounterButton>
      <h2>Sum: {countersState.counter1 + countersState.counter2}</h2>
    </>
  )
}
// const App = () => {
//   const [counter, setCounter] = useState(100)
//   const [counter2, setCounter2] = useState(100)

//   const handleClick = () => {
//     setCounter(counter + 1)
//   }
//   const handleClick2 = () => {
//     setCounter2(counter2 + 1)
//   }
//   return (
//     <>
//       <CounterButton value={counter} handler={handleClick}>
//         Click 1
//       </CounterButton>
//       <CounterButton value={counter2} handler={handleClick2}>
//         Click 2
//       </CounterButton>
//       <h2>Sum: {counter + counter2}</h2>
//     </>
//   )
// }

export default App
// hook = function
// use
// import { useState } from 'react'

// const App = () => {
//   const [counter, func] = useState(100)
//   console.log('counter', counter)
//   // let counter
//   // let counter = 0

//   const handleClick = () => {
//     // counter = 100
//     // func(100)
//     // counter++
//     // counter++
//     // counter+=1
//     // counter=counter + 1
//     func(counter + 1)
//     console.log('counter', counter)
//   }

//   return (
//     <>
//       <button onClick={() => handleClick()}>Click</button>
//       <h3>Clicks: {counter}</h3>
//     </>
//   )
// }

// export default App

// const button = document.querySelector('button')
// // button.addEventListener('click',(e)=>{})
// const handleClick = (e) => {
//   // smth
// }
// button.addEventListener('click', handleClick)
// const App = () => {
//   // const handleClick = (event) => {
//   //   console.log('handleClick', event)
//   //   // smth
//   // }
//   const handleClick = (value) => {
//     console.log('handleClick', value)
//     // smth
//   }

//   return (
//     <div>
//       <h1>app</h1>
//       {/* <button onClick={handleClick}>CLick</button> */}
//       <button onClick={() => handleClick(10)}>CLick</button>
//     </div>
//   )
// }

// export default App

// // const button = document.querySelector('button')
// // // button.addEventListener('click',(e)=>{})
// // const handleClick = (e) => {
// //   // smth
// // }
// // button.addEventListener('click', handleClick)
