import { useState, useRef, useEffect } from 'react'
import './App.css'

export function App() {

// VERSIONE MILESTONE 1 E 2 CON SOLO CAMPI CONTROLLATI
  // const [nomeCompleto, setNomeCompleto] = useState('');
  // const [username, setUsername] = useState('');
  // const [password, setPassword] = useState('');
  // const [specializzazione, setSpecializzazione] = useState('');
  // const [anniEsperienza, setAnniEsperienza] = useState('');
  // const [descrizione, setDescrizione] = useState('');

  //VERSIONE MILESTONE 3 CON CAMPI NON CONTROLLATI
  const nomeRef = useRef();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const specializzazioneRef = useRef();
  const anniEsperienzaRef = useRef();
  const descrizioneRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    if(
    nomeCompletoRef.current.value.trim() === '' ||
    username.trim() === '' ||
    password.trim() === '' ||
    specializzazioneRef.current.value === '' ||
    anniEsperienzaRef.current.value === '' || Number(anniEsperienzaRef.current.value) < 1 ||
    descrizioneRef.current.value.trim() === ''
  ) {
    alert('Attenzione! Devi compilare tutti i campi.');
    return;
  }


    console.log(`
      Hai fatto il submit con :
      - Nome completo: ${nomeRef.current.value};
      - Username: ${username};
      - Password: ${password};
      - Specializzazione: ${specializzazioneRef.current.value};
      - Anni d'esperienza: ${anniEsperienzaRef.current.value};
      - descrizione: ${descrizioneRef.current.value};
      `)
  }

const letters = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()-_=+[]{}|;:'\"\\,.<>?/`~";

const isUsernameValid =
  username.length >= 6 &&
  [...username].every(char =>
    letters.includes(char) || numbers.includes(char)
  );

  const isPasswordValid =
  password.length >= 8 &&
  [...password].some(char => letters.includes(char)) &&
  [...password].some(char => numbers.includes(char)) &&
  [...password].some(char => symbols.includes(char));

const isDescriptionValid =
  descrizioneRef.current?.value.trim().length >= 100 &&
  descrizioneRef.current?.value.trim().length <= 1000;


  useEffect(() => {
    nomeRef.current.focus();
    nomeRef.current.select();
  },[]);

  const handleReset = () =>  {
  // Reset dei campi controllati
  setUsername('');
  setPassword('');

  // Reset dei campi non controllati
  nomeRef.current.value = '';
  specializzazioneRef.current.value = '';
  anniEsperienzaRef.current.value = '';
  descrizioneRef.current.value = '';
};

const scrollToBeginning = () => {
  document.getElementById('beginning').scrollIntoView({ behavior:'smooth'});
};

  return (
    <div>
      <h1 id='beginning'>FORM</h1>
      <form onSubmit={handleSubmit}>
        <section>
          <input
           type="text"
          //  value={nome}
           ref={nomeRef}
          //  onChange={(e) => setNome(e.target.value)}
           placeholder='Inserisci nome ...'
           />
        </section>
        <section>
          <input
           type="text"
           value={username}
           onChange={(e) => setUsername(e.target.value)}
           placeholder='Username...'
           />
           {/* <strong>{
           username.length < 6 
           ? 'Almeno 6 caratteri' 
           : !/^[a-zA-Z0-9]+$/.test(username)
            ? 'Solo caratteri alfanumerici'
            : 'Username valido' 
           }</strong> */}
           <strong style={{ color: isUsernameValid ? "green" : "red" }}>
            {isUsernameValid ? "Username valido" : "Username non valido"}
          </strong>
        </section>
        <section>
          <input
           type="password"
           value={password}
           onChange={(e) => setPassword(e.target.value)}
           placeholder='Password...'
           />
           {/* <strong>{
           password.length < 8
            ? "Almeno 8 caratteri"
            : !/[a-zA-Z]/.test(password)
              ? "Deve contenere almeno una lettera"
              : !/[0-9]/.test(password)
                ? "Deve contenere almeno un numero"
                : !/[^a-zA-Z0-9]/.test(password)
                  ? "Deve contenere almeno un simbolo"
                  : "Password valida"
                  }
           </strong> */}
           <strong style={{ color: isPasswordValid ? "green" : "red" }}>
              {isPasswordValid ? "Password valida" : "Password non valida"}
          </strong>
        </section>
        <section>
          <select
           ref={specializzazioneRef}
          //  value={specializzazione}
          //  onChange={(e) => setSpecializzazione(e.target.value)}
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
           ref={anniEsperienzaRef}
          //  value={anniEsperienza}
          //  onChange={(e) => setAnniEsperienza(e.target.value)}
           placeholder="Inserisci anni d'esperienza"
           />
           <strong style={{color: Number(anniEsperienzaRef.current?.value) >= 1 ? "#16a34a" : "#dc2626"}}>
            {anniEsperienzaRef.current?.value !== '' && Number(anniEsperienzaRef.current?.value) >= 1
              ? "Idoneo"
              : "Non idoneo senza esperienza"
              }
              </strong>
        </section>
        <section>
          <textarea
           type="textarea"
           ref={descrizioneRef}
          //  value={descrizione}
          //  onChange={(e) => setDescrizione(e.target.value)}
           placeholder='Descriviti'
           />
           {/* <strong>{
           descrizione.trim().length < 100
           ? "La descrizione deve contenere almeno 100 caratteri"
           : descrizione.trim().length > 1000
            ? "La descrizione non può superare i 1000 caratteri"
            : "Descrizione valida"}
            </strong> */}
            <strong style={{ color: isDescriptionValid ? "green" : "red" }}>
              {isDescriptionValid ? "Descrizione valida" : "Descrizione non valida"}
            </strong>
        </section>
        <button type='submit'>Registrati</button>
        <button onClick={handleReset}>Reset Form</button>
        <button type="button" className="freccia-su" onClick={scrollToBeginning}>
          ↑
        </button>
      </form>
    </div>
  )
}

 
