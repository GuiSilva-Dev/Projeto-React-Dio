import { useState } from 'react'
import './App.css'
import Card from './Components/Cards/Card'
import Button from './Components/Buttons/Button'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>

      <Card title='novo card 1' photo={"https://dynamic-media-cdn.tripadvisor.com/media/photo-o/24/37/aa/3d/caption.jpg?w=800&h=800&s=1"} />
      <Button label= 'botao 1'/>
      <Card title='novo card 2' photo={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAFp0iAK64cdWEYUVhnA-bUPLNSys4OnPrOqCHQ96kEA&s"} />
      <Button label= 'botao 2'/>
      <Card title='novo card 3' photo={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmKeavxj_LR9fM7PiT5WQ1eUiZzCAhW6I-z_nWg8FyqA&s"} />
      <Button label= 'botao 3'/>

    </>
  )
}

export default App
