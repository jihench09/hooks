import Rating from '@mui/material/Rating';
import ListGroup from 'react-bootstrap/ListGroup';
import MovieCard from './MovieCard';
import { useState } from 'react';

const FiltreMovie = ({ movies, setSearch, search, value, setValue }) => {


  var searching = movies.filter((el, i, t) => (search === '' || el.title.toLowerCase().includes(search.toLowerCase())) && ((value === 0 || el.rating === value)));
  var [montre, setMontre] = useState(false)
  return (
    <div >
      <input value={search} type='text' onChange={(e) => { setSearch(e.target.value); setMontre(false) }} />
      <Rating
        value={value}
        onChange={(e, newValue) => {
          setValue(newValue);
        }}
      />
      <button onClick={() => { setValue(0); setSearch('') }} >REST</button>
      {(montre === false && (search !== "" || value !== 0)) && searching.map((el => <ListGroup>
        <ListGroup.Item style={{ width: '188px', height: '40px' }} onClick={() => { setSearch(el.title); setMontre(true) }}>{el.title}</ListGroup.Item>

      </ListGroup>))}



      {searching.length !== 0 && (search !== '' || value !== 0) && <h1 style={{ color: 'blue', textAlign: 'center' }}>film selectionnes:</h1>}
      {searching.length === 0 && (value !== 0 || search !== '') && <h1 style={{ color: 'blue', textAlign: 'center' }}>no movies</h1>}

      <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap' }}>




        {((search !== '') || (value !== 0)) && searching.map((el, i) => <MovieCard key={i} el={el} />)}

      </div>



    </div>
  )
}
export default FiltreMovie