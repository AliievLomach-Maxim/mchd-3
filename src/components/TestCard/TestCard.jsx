const TestCard = ({ children }) => {
  return (
    <div>
      <h2>Title</h2>
      <hr />
      {children}
    </div>
  )
}

export default TestCard
// // import './TestCard.css'
// import clsx from 'clsx'
// import css from './TestCard.module.css'

// const TestCard = () => {
//   const isOnline = true
//   //   const clNames = [css.title, css.green].join(' ')
//   //   const clNames = clsx(css.title, isOnline ? css.green : css.red)
//   const clNames = clsx(css.title, isOnline && css.red)
//   return (
//     <div>
//       {/* <h1 className='title red'>TEST</h1> */}
//       <h1 className={clNames}>TEST</h1>
//       <p>test</p>
//       <p>test</p>
//     </div>
//   )
// }

// export default TestCard
