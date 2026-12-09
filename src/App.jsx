import { useState } from 'react'
import './App.css'

export function App() {


  const [nomeCompleto, setNomeCompleto] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [specializzazione, setSpecializzazione] = useState([]);
  const [anniEsperienza, setAnniEsperienza] = useState(0);
  const [descrizione, setDescrizione] = useState('');

  const submit = (e) => {
    e.prevent.Default();
    console.log(`
      Hai fatto il submit con :
      - Nome completo: ${nomeCompleto};
      - Username: ${username};
      - Password: ${password};
      - Specializzazione: ${specializzazione};
      - Anni d'esperienza: ${anniEsperienza};
      - descrizione: ${descrizione};
      `)
  }


  return (
    <div>
      <form>
        <section>
          <input
           type="text"
           value={nomeCompleto}
           onChange={(e) => setNomeCompleto(e.target.value)}
           placeholder='Inserisci nome e cognome...'
           />
        </section>
        <section>
          <input
           type="text"
           value={username}
           onChange={(e) => setUsername(e.target.value)}
           placeholder='Username...'
           />
        </section>
        <section>
          <input
           type="password"
           value={password}
           onChange={(e) => setPassword(e.target.value)}
           placeholder='Password...'
           />
        </section>
        <section>
          <select
           type="radio"
           value={specializzazione}
           onChange={(e) => setSpecializzazione(e.target.value)}
           placeholder='Inserisci nome e cognome...'>
            <option value=''>Seleziona una specializzazione</option>
            <option value='Full Stack'>Full Stack</option>
            <option value='Frontend'>Frontend</option>
            <option value='Backend'>Backend</option>
          </select>
        </section>
        <section>
          <input
           type="number"
           value={anniEsperienza}
           onChange={(e) => setAnniEsperienza(e.target.value)}
           placeholder="Inserisci anni d'esperienza"
           />
        </section>
        <section>
          <input
           type="textarea"
           value={descrizione}
           onChange={(e) => setDescrizione(e.target.value)}
           placeholder='Descriviti'
           />
        </section>
      </form>
    </div>
  )
}

 
