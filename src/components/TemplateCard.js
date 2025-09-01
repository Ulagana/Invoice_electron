export default function TemplateCard({ template, onSelect }) {

    return (
      <div className="card mb-3">
        <div className="card-body text-center">
          <h5>{template.name}</h5>
          <p style={{ fontSize: "40px" }}>{template.preview}</p>
          <button className="btn btn-outline-primary" onClick={() => onSelect(template)}>
            Select
          </button>
        </div>
      </div>
    );
  }
