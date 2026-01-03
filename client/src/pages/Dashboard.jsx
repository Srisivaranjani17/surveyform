import { useEffect, useState, useContext } from 'react';
import { Container, Card, Button, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import api from '../api';
import AuthContext from '../context/AuthContext';

const Dashboard = () => {
    const [surveys, setSurveys] = useState([]);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchSurveys = async () => {
            try {
                const res = await api.get('/surveys');
                setSurveys(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchSurveys();
    }, []);

    return (
        <Container className="mt-4">
            <h2>Available Surveys</h2>
            <Row>
                {surveys.map(survey => (
                    <Col md={4} key={survey._id} className="mb-3">
                        <Card>
                            <Card.Body>
                                <Card.Title>{survey.title}</Card.Title>
                                <Card.Text>{survey.description}</Card.Text>
                                <Card.Text><small className="text-muted">By: {survey.creator?.username}</small></Card.Text>
                                <Button as={Link} to={`/take/${survey._id}`} variant="primary" className="me-2">Take Survey</Button>
                                {user && user.id === survey.creator?._id && (
                                    <Button as={Link} to={`/results/${survey._id}`} variant="outline-info">View Results</Button>
                                )}
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default Dashboard;
