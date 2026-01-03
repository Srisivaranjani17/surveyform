import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Form, Button, Card, Alert } from 'react-bootstrap';
import api from '../api';

const TakeSurvey = () => {
    const { id } = useParams();
    const [survey, setSurvey] = useState(null);
    const [answers, setAnswers] = useState({});
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchSurvey = async () => {
            try {
                const res = await api.get(`/surveys/${id}`);
                setSurvey(res.data);
            } catch (err) {
                setError('Failed to load survey');
            }
        };
        fetchSurvey();
    }, [id]);

    const handleChange = (questionId, value) => {
        setAnswers({ ...answers, [questionId]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formattedAnswers = Object.keys(answers).map(qId => ({
            questionId: qId,
            answer: answers[qId]
        }));

        try {
            await api.post(`/surveys/${id}/response`, { answers: formattedAnswers });
            alert('Response submitted!');
            navigate('/');
        } catch (err) {
            console.error(err);
            alert('Failed to submit response');
        }
    };

    if (error) return <Alert variant="danger">{error}</Alert>;
    if (!survey) return <p>Loading...</p>;

    return (
        <Container className="mt-4">
            <h2>{survey.title}</h2>
            <p>{survey.description}</p>
            <Form onSubmit={handleSubmit}>
                {survey.questions.map((q) => (
                    <Card key={q._id} className="mb-3">
                        <Card.Body>
                            <Form.Label>{q.text}</Form.Label>
                            {q.type === 'short-answer' ? (
                                <Form.Control
                                    type="text"
                                    onChange={e => handleChange(q._id, e.target.value)}
                                    required
                                />
                            ) : (
                                q.options.map(opt => (
                                    <Form.Check
                                        key={opt._id}
                                        type="radio"
                                        label={opt.text}
                                        name={`q-${q._id}`}
                                        value={opt.text}
                                        onChange={e => handleChange(q._id, e.target.value)}
                                        required
                                    />
                                ))
                            )}
                        </Card.Body>
                    </Card>
                ))}
                <Button variant="primary" type="submit">Submit Response</Button>
            </Form>
        </Container>
    );
};

export default TakeSurvey;
