
type SingleTaskProps = {
    taskName: string;
    isTaskCompleted: boolean;
    id: number;
    completeTask: (id: number) => void;
    cancelTask: (id:  number) => void;
};

const SingleTask = ({ taskName, isTaskCompleted, id, completeTask, cancelTask }: SingleTaskProps) => {
    const handleTickClick = () => {
        completeTask(id);
    }

    const handleCrossClick = () => {
        cancelTask(id);
    }
    console.log('isTaskComplete ', isTaskCompleted);
    return (
        <li key = {id}>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', width: '15%', backgroundColor: "#eee" }} className="task-item">
                
                <div
                    className="tick-icon"
                    onClick={handleTickClick}
                >
                    ✓
                </div>
                <div style={{ flexGrow: 1, textDecoration: isTaskCompleted ? 'line-through' : 'none' }}>
                    {taskName}
                </div>
                <div onClick={handleCrossClick}  style={{ marginLeft: '8px', color: 'red' }}>X</div>
            </div>
        </li>
    );
};

export default SingleTask;