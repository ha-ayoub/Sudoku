export default function DifficultySelector({ difficulty }) {
    const getDifficultyColor = () => {
        switch (difficulty) {
            case 'Easy':
                return '#4caf50';
            case 'Medium':
                return '#ff9800';
            case 'Hard':
                return '#f44336';
            default:
                return '#9e9e9e';
        }
    };

    return (
        <div className="difficulty-badge">
            <span 
                className="difficulty-label"
                style={{ backgroundColor: getDifficultyColor() }}
            >
                {difficulty}
            </span>
        </div>
    );
}