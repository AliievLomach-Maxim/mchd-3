import { useEffect, useState } from 'react'
import db from '../posts.db.json'

const getStartPage = () => {
  const localPage = localStorage.getItem('currentPage')
  if (localPage !== null) return JSON.parse(localPage)
  return 1
}

const App = () => {
  const [page, setPage] = useState(getStartPage)

  const handleNext = () => {
    setPage(page + 1)
  }

  const handlePrev = () => {
    setPage(page - 1)
  }
  const maxPages = db.length
  const currentPost = db[page - 1]

  useEffect(() => {
    localStorage.setItem('currentPage', page)
  }, [page])

  return (
    <div>
      <Navigation maxPages={maxPages} onNext={handleNext} onPrev={handlePrev} page={page} />
      <hr />
      <PostCard post={currentPost} />
    </div>
  )
}

export default App

// import { useEffect, useState } from 'react'

// const setDefaultCounter = () => {
//   const localCounterValue = localStorage.getItem('counterValue')
//   if (localCounterValue !== null) {
//     return JSON.parse(localStorage.getItem('counterValue'))
//   } else {
//     return 0
//   }
// }

// const App = () => {
//   const [counter, setCounter] = useState(setDefaultCounter)

//   useEffect(() => {
//     localStorage.setItem('counterValue', counter)
//   }, [counter])
//   //
//   return (
//     <div>
//       <button onClick={() => setCounter(counter + 1)}>Clicks: {counter}</button>
//     </div>
//   )
// }

// export default App
// import { useState } from 'react'
// import Timer from './components/Timer/Timer'

// const App = () => {
//   const [isShowTimer, setIsShowTimer] = useState(false)
//   return (
//     <div>
//       <button onClick={() => setIsShowTimer(!isShowTimer)}>{isShowTimer ? 'Hide' : 'Show'}</button>
//       <hr />
//       {isShowTimer && <Timer />}
//     </div>
//   )
// }

// export default App
//
// import { useEffect, useState } from 'react'
import Navigation from './components/Navigation/Navigation'
import PostCard from './components/PostCard/PostCard'

// const App = () => {
//   const [counter, setCounter] = useState(0)
//   const [counter2, setCounter2] = useState(0)

//   // Mounting >>
//   useEffect(() => {
//     console.log('Mounted in useEffect')
//   }, [])

//   // subscribe counter 2 + mounting>>
//   useEffect(() => {
//     console.log('counter2', counter2)
//   }, [counter2])

//   // subscribe counter:
//   useEffect(() => {
//     if (counter === 0) return
//     //
//     console.log('counter', counter)
//   }, [counter])

//   console.log('Mounted')

//   return (
//     <div>
//       <button onClick={() => setCounter(counter + 1)}>CLick {counter}</button>
//       <button onClick={() => setCounter2(counter2 + 1)}>CLick {counter2}</button>
//     </div>
//   )
// }

// export default App
