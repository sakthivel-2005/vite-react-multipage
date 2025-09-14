// src/App.jsx
import { useState, useEffect } from "react";

// Page 1: Form Component
function FormPage({ onNext, initialData }) {
  const [name, setName] = useState(initialData?.name || "");
  const [course, setCourse] = useState(initialData?.course || "");

  // Sync when initialData changes
  useEffect(() => {
    setName(initialData?.name || "");
    setCourse(initialData?.course || "");
  }, [initialData]);

  function handleSubmit(e) {
    e.preventDefault();
    if (name.trim() && course.trim()) {
      onNext({ name: name.trim(), course: course.trim() });
    } else {
      alert("Please enter both Name and Course");
    }
  }

  return (
    <div className="card" role="region" aria-label="Form Page">
      <h2>Step 1: Enter Your Details</h2>
      <form onSubmit={handleSubmit}>
        <input
          value={name}
          placeholder="Enter Name"
          onChange={(e) => setName(e.target.value)}
          autoFocus
          aria-label="Name"
        />
        <input
          value={course}
          placeholder="Enter Course"
          onChange={(e) => setCourse(e.target.value)}
          aria-label="Course"
        />
        <button type="submit">Next ➡</button>
      </form>
    </div>
  );
}

// Page 2: Confirmation Page
function ConfirmPage({ data, onConfirm, onEdit }) {
  if (!data)
    return (
      <div className="card">
        <h2>No data to confirm</h2>
        <p>Please fill the form first.</p>
        <button onClick={onEdit}>Go to Form</button>
      </div>
    );

  return (
    <div className="card" role="region" aria-label="Confirm Page">
      <h2>Step 2: Confirm Details</h2>
      <p>
        <b>Name:</b> {data.name}
      </p>
      <p>
        <b>Course:</b> {data.course}
      </p>
      <div className="row">
        <button className="small-btn" onClick={onConfirm}>
          ✅ Confirm
        </button>
        <button className="small-btn" onClick={onEdit}>
          ✏ Edit
        </button>
      </div>
    </div>
  );
}

// Page 3: Final Display Page
function FinalPage({ data, onRestart }) {
  if (!data)
    return (
      <div className="card">
        <h2>No submission found</h2>
        <button onClick={onRestart}>Back to Start</button>
      </div>
    );

  return (
    <div className="card" role="region" aria-label="Final Page">
      <h2>🎉 Step 3: Final Submission</h2>
      <p>
        <b>Name:</b> {data.name}
      </p>
      <p>
        <b>Course:</b> {data.course}
      </p>
      <p>✅ Your data has been submitted successfully.</p>
      <button onClick={onRestart}>🔄 Restart</button>
    </div>
  );
}

// Main App
export default function App() {
  const [page, setPage] = useState(1);
  const [formData, setFormData] = useState(null);

  // Prevent landing on confirm/final when there is no data
  useEffect(() => {
    if ((page === 2 || page === 3) && !formData) {
      setPage(1);
    }
  }, [page, formData]);

  return (
    <div>
      <h1>React Multi-Page Example</h1>

      {page === 1 && (
        <FormPage
          initialData={formData}
          onNext={(data) => {
            setFormData(data);
            setPage(2);
          }}
        />
      )}

      {page === 2 && (
        <ConfirmPage
          data={formData}
          onConfirm={() => setPage(3)}
          onEdit={() => setPage(1)}
        />
      )}

      {page === 3 && (
        <FinalPage
          data={formData}
          onRestart={() => {
            setFormData(null);
            setPage(1);
          }}
        />
      )}
    </div>
  );
}
