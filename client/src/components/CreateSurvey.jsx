import { useState } from 'react';
import { Form, Button, Container, Row, Col, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const CreateSurvey = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [questions, setQuestions] = useState([{ text: '', type: 'short-answer', options: [{ text: '' }] }]);
    const navigate = useNavigate();

    const addQuestion = () => {
        setQuestions([...questions, { text: '', type: 'short-answer', options: [{ text: '' }] }]);
    };

    const updateQuestion = (index, field, value) => {
        const newQuestions = [...questions];
        newQuestions[index][field] = value;
        setQuestions(newQuestions);
    };

    const addOption = (qIndex) => {
        const newQuestions = [...questions];
        newQuestions[qIndex].options.push({ text: '' });
        setQuestions(newQuestions);
    };

    const updateOption = (qIndex, oIndex, value) => {
        const newQuestions = [...questions];
        newQuestions[qIndex].options[oIndex].text = value;
        setQuestions(newQuestions);
    };

    const removeQuestion = (index) => {
        const newQuestions = [...questions];
        newQuestions.splice(index, 1);
        setQuestions(newQuestions);
    };

    const removeOption = (qIndex, oIndex) => {
        const newQuestions = [...questions];
        newQuestions[qIndex].options.splice(oIndex, 1);
        setQuestions(newQuestions);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const formattedQuestions = questions.map(q => {
                if (q.type === 'short-answer') {
                    return { ...q, options: [] };
                }
                return {
                    ...q,
                    options: q.options.filter(opt => opt.text.trim() !== '')
                };
            });

            console.log('Sending survey:', { title, description, questions: formattedQuestions });
            await api.post('/surveys', { title, description, questions: formattedQuestions });
            navigate('/');
        } catch (err) {
            console.error('Create survey error:', err);
            const msg = err.response?.data?.error || err.response?.data?.message || 'Failed to create survey';
            alert(msg);
        }
    };

    return (
        <Container className="mt-4">
            <h2>Create Survey</h2>
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                    <Form.Label>Title</Form.Label>
                    <Form.Control type="text" value={title} onChange={e => setTitle(e.target.value)} required />
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Description</Form.Label>
                    <Form.Control as="textarea" rows={3} value={description} onChange={e => setDescription(e.target.value)} />
                </Form.Group>

                {questions.map((q, qIndex) => (
                    <Card key={qIndex} className="mb-3">
                        <Card.Body>
                            <Row className="mb-2">
                                <Col md={8}>
                                    <Form.Control
                                        type="text"
                                        placeholder="Question Text"
                                        value={q.text}
                                        onChange={e => updateQuestion(qIndex, 'text', e.target.value)}
                                        required
                                    />
                                </Col>
                                <Col md={3}>
                                    <Form.Select
                                        value={q.type}
                                        onChange={e => updateQuestion(qIndex, 'type', e.target.value)}
                                    >
                                        <option value="short-answer">Short Answer</option>
                                        <option value="multiple-choice">Multiple Choice</option>
                                    </Form.Select>
                                </Col>
                                <Col md={1}>
                                    <Button variant="danger" size="sm" onClick={() => removeQuestion(qIndex)}>X</Button>
                                </Col>
                            </Row>

                            {q.type === 'multiple-choice' && (
                                <div className="ms-4">
                                    <h6>Options</h6>
                                    {q.options.map((opt, oIndex) => (
                                        <Row key={oIndex} className="mb-2">
                                            <Col md={8}>
                                                <Form.Control
                                                    type="text"
                                                    placeholder="Option Text"
                                                    value={opt.text}
                                                    onChange={e => updateOption(qIndex, oIndex, e.target.value)}
                                                    required
                                                />
                                            </Col>
                                            <Col md={1}>
                                                <Button variant="outline-danger" size="sm" onClick={() => removeOption(qIndex, oIndex)}>X</Button>
                                            </Col>
                                        </Row>
                                    ))}
                                    <Button variant="outline-secondary" size="sm" onClick={() => addOption(qIndex)}>Add Option</Button>
                                </div>
                            )}
                        </Card.Body>
                    </Card>
                ))}

                <Button variant="secondary" onClick={addQuestion} className="me-2">Add Question</Button>
                <Button variant="primary" type="submit">Create Survey</Button>
            </Form>
        </Container>
    );
};

export default CreateSurvey;
