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
      </form>
    </div>
  )
}

 
