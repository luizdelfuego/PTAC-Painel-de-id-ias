import { useState } from "react"

const CORES = ["amarelo", "rosa", "verde", "azul"]

function App() {
  const [ideias, setIdeias] = useState([]);
  const [novaIdeia, setNovaIdeia] = useState("")
  const [erro, setErro] = useState("")

  const total = ideias.length
  const feitas = ideias.filter((i) => i.feita).length 
  function adicionar(e) {
    e.preventDefault()
    const texto = novaIdeia.trim()

   if (texto === "") {
      setErro("Escreva alguma coisa antes de colar a ideia!")
      return; }
    if (texto.length < 3) {
      setErro("Essa ideia está curta demais (mínimo 3 letras).")
      return; }
    if (ideias.some((i) => i.texto.toLowerCase() === texto.toLowerCase())) {
      setErro("Você já anotou essa ideia.")
      return}
   const nova = {
      id: Date.now(),
      texto,
      feita: false,
      cor: CORES[ideias.length % CORES.length], }
    setIdeias([nova, ...ideias])
    setNovaIdeia("")
    setErro("")}
  function alternar(id) {
    setIdeias(ideias.map((i) => (i.id === id ? { ...i, feita: !i.feita } : i)))}
  function remover(id) {
    setIdeias(ideias.filter((i) => i.id !== id)) }
return (
    <main className="painel">
      <header className="topo">
        <h1>
        painel de <span>ideias</span>
        </h1>
        <p>anote antes que suma</p>
      </header>

   <form className="form" onSubmit={adicionar}>
  <input
         type="text"
        value={novaIdeia}
          onChange={(e) => {
            setNovaIdeia(e.target.value);
       if (erro) setErro("")}}
      placeholder="Qual é a ideia de hoje?"
    />
    <button type="submit">colar +</button>
     </form>  {erro && <p className="erro"> {erro}</p>}
    <div className="contador">
      <div>
       <strong>{total}</strong> {total === 1 ? "ideia" : "ideias"}
   </div> <div>
      <strong>{feitas}</strong> {feitas === 1 ? "concluída" : "concluídas"}
    </div> </div>
      {total === 0 ? (
        <p className="vazio">O mural está vazio. Escreva a primeira ideia!s</p> ) : (
        <ul className="mural">
          {ideias.map((ideia, idx) => (
            <li
              key={ideia.id}
              className={`nota ${ideia.cor} ${ideia.feita ? "feita" : ""}`}
              style={{ "--giro": `${idx % 2 === 0 ? -1.5 : 1.8}deg` }}>
              <label>
               <input
               type="checkbox"
                checked={ideia.feita}
                 onChange={() => alternar(ideia.id)}
                />
                <span className="texto">{ideia.texto}</span>
        </label>
        <button
        className="remover"
         onClick={() => remover(ideia.id)}
         aria-label="Remover ideia"
         ></button>  </li>))}  </ul>)}  
         </main>)}
     export default App
