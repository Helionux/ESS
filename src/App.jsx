const todos = [
  'presenter react',
  'presnter vite',
  'presenter jsx'
]

function App() {
  return (
    <div>
      <Title color="red">Mon composant</Title>
      <input type="text" />
      <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Delectus maiores iste tempora, consectetur itaque suscipit accusamus amet voluptas error consequuntur recusandae, molestias quod? Officiis ab doloribus sint. Officia, omnis cupiditate?</p>

      <ul>
        {todos.map(todos => (<li key={todos}>{todos}</li>))}
      </ul>
    </div>
  )
}


function Title({ color, children }) {
  return <h1 style ={{color:color}}>{children}</h1>
}

export default App
