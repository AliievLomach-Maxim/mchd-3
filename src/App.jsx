// import './App.css'
import css from './App.module.css'
import Button from './components/Button/Button'
import TestCard from './components/TestCard/TestCard'
import { AiFillCodepenCircle } from 'react-icons/ai'

const App = () => {
  return (
    <div>
      <h1 className={css.title}>HELLO</h1>
      <hr />
      <TestCard>
        <Button>default click</Button>
        <Button variant='danger'>DELETE</Button>
        <br />
        <Button variant='info' radius sm>
          info click
        </Button>
        <br />
        <Button variant='info' sm>
          new click
        </Button>
      </TestCard>
      <p>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Repellat quia cum eius quo
        doloribus laudantium minima reprehenderit necessitatibus natus excepturi quas voluptas
        voluptatum facere earum dolorem, molestias dolore. Deleniti, delectus.
      </p>
      <AiFillCodepenCircle className={css.icon} />
    </div>
  )
}

export default App

// const button = document.querySelector('button')
// button.style.accentColor
