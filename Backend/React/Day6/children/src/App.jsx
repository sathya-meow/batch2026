import Card from './components/Card';
import ActionButton from './components/ActionButton';

const App = () => {
  return (
    <div className="p-5">

      <Card title="Student Details">
        <p>Name: Sathya</p>
        <p>Course: B.Sc Computer Science</p>
      </Card>

      <Card title="Class Timing">
        <p>12 PM to 2 PM</p>
      </Card>

      <ActionButton variant="primary">
        Save
      </ActionButton>

      <ActionButton variant="danger">
        Delete
      </ActionButton>

    </div>
  );
};

export default App;