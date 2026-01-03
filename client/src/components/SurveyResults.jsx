import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Card, ListGroup, Alert } from 'react-bootstrap';
import { Bar } from 'react-chartjs-2';
import api from '../api';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

const SurveyResults = () => {
    const { id } = useParams();
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await api.get(`/surveys/${id}/results`);
                setData(res.data);
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to load results');
            }
        };
        fetchData();
    }, [id]);

    if (error) return <Alert variant="danger" className="mt-4">{error}</Alert>;
    if (!data) return <p className="mt-4">Loading...</p>;

    const { survey, responses } = data;

    const getChartData = (question) => {
        // Count occurrences
        const counts = {};
        question.options.forEach(opt => counts[opt.text] = 0);

        responses.forEach(r => {
            const answer = r.answers.find(a => a.questionId === question._id);
            if (answer && counts[answer.answer] !== undefined) {
                counts[answer.answer]++;
            }
        });

        return {
            labels: Object.keys(counts),
            datasets: [
                {
                    label: 'Votes',
                    data: Object.values(counts),
                    backgroundColor: 'rgba(75, 192, 192, 0.5)',
                }
            ]
        };
    };

    return (
        <Container className="mt-4">
            <h2>Results: {survey.title}</h2>
            <p>Total Responses: {responses.length}</p>

            {survey.questions.map(q => (
                <Card key={q._id} className="mb-4">
                    <Card.Body>
                        <Card.Title>{q.text}</Card.Title>
                        {q.type === 'multiple-choice' ? (
                            <Bar data={getChartData(q)} options={{ responsive: true }} />
                        ) : (
                            <ListGroup variant="flush">
                                {responses.map((r, idx) => {
                                    const ans = r.answers.find(a => a.questionId === q._id);
                                    return ans ? <ListGroup.Item key={idx}>{ans.answer}</ListGroup.Item> : null;
                                })}
                            </ListGroup>
                        )}
                    </Card.Body>
                </Card>
            ))}
        </Container>
    );
};

export default SurveyResults;
