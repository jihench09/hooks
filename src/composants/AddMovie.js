import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Rating from '@mui/material/Rating';

import Form from 'react-bootstrap/Form';

const AddMovie = ({ movies, setMovies }) => {
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    const [title, setTilte] = useState('')
    const [description, setDescription] = useState('')
    const [posterURL, setPosterURL] = useState('')
    const [rating, setRating] = useState(0)
    var addmovie = () => title === '' || description === '' || posterURL === '' ? alert('3abi les champs lkol') : setMovies([...movies, { title, description, posterURL, rating, id: Math.random() }])
    return (
        <>
            <div style={{ display: 'flex', justifyContent: 'end' }}>
                <Button variant="primary" onClick={handleShow}>
                    +
                </Button>
            </div>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Add movie</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3" >
                            <Form.Label>title</Form.Label>
                            <Form.Control type="text" placeholder="tilte" onChange={(e) => setTilte(e.target.value)} />

                        </Form.Group>

                        <Form.Group className="mb-3" >
                            <Form.Label>description</Form.Label>
                            <Form.Control type="text" placeholder="description" onChange={(e) => setDescription(e.target.value)} />

                        </Form.Group>

                        <Form.Group className="mb-3" >
                            <Form.Label>Image</Form.Label>
                            <Form.Control type="text" placeholder="image" onChange={(e) => setPosterURL(e.target.value)} />

                        </Form.Group>

                        <Form.Group className="mb-3" >
                            <Form.Label>Rating</Form.Label>
                            <br></br>

                            <Rating onChange={(e) => setRating(e.target.value)} />

                        </Form.Group>



                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={() => { addmovie(); handleClose(); setTilte(''); setDescription(''); setRating(0); setPosterURL('') }}>
                        Add
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    )
}
export default AddMovie