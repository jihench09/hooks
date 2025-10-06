
import Card from 'react-bootstrap/Card';
import Rating from '@mui/material/Rating';
import { useState } from 'react';

const MovieCard = ({ el }) => {
    const [showmore, setShowmore] = useState(false)
    return (
        <>
            <Card style={{ width: '18rem' }}>
                <Card.Img style={{ width: '280px', height: '430px' }} variant="top" src={el.posterURL} />
                <Card.Body>
                    <Card.Title>{el.title}</Card.Title>
                    <Card.Text>
                        {
                            showmore ? el.description : el.description.substring(0, 100)
                        }

                        <button className={showmore ? "a5ther bout" : "a7mer bout"} onClick={() => setShowmore(!showmore)}>{showmore ? "show less" : "show more"}</button>
                    </Card.Text>

                    <Rating name="read-only" value={el.rating} readOnly />
                </Card.Body>
            </Card>
        </>
    )
}
export default MovieCard