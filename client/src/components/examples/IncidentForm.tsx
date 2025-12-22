import IncidentForm from "../IncidentForm";

export default function IncidentFormExample() {
  return (
    <div className="max-w-md">
      <IncidentForm onSubmit={(data) => console.log("Form submitted:", data)} />
    </div>
  );
}
