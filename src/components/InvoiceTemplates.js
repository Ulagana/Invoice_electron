import TemplateCard from "./TemplateCard";
import InvoiceTemplate1 from "./Templatees/InvoiceTemplate1";
import InvoiceTemplate2 from "./Templatees/InvoiceTemplate2";
import InvoiceTemplate3 from "./Templatees/InvoiceTemplate3";
import InvoiceTemplate4 from "./Templatees/InvoiceTemplate4";
import InvoiceTemplate5 from "./Templatees/InvoiceTemplate5";
import InvoiceTemplate6 from "./Templatees/InvoiceTemplate6";

const templates = [
  { id: 1, name: "Classic", preview: "📄", component: InvoiceTemplate1 },
  { id: 2, name: "Modern", preview: "🧾", component: InvoiceTemplate2 },
  { id: 3, name: "Minimal", preview: "📘", component: InvoiceTemplate3 },
  { id: 4, name: "profesinal", preview: "📄", component: InvoiceTemplate4 },
  { id: 5, name: "corprate", preview: "🧾", component: InvoiceTemplate5 },
  { id: 6, name: "business", preview: "📘", component: InvoiceTemplate6 },
];

export default function InvoiceTemplates({ invoiceData, onSelect }) {
  return (
    <div className="container">
      <h2 className="mb-4">Select a Template</h2>
      <div className="row">
        {templates.map(t => (
          <div className="col-md-4 mb-4" key={t.id}>
            <TemplateCard
              template={t}
              onSelect={() => onSelect(t)}
            />
            {t.id === 1  && (
              <div className="mt-2 p-2  " style={{ 
                transform: 'scale(0.8)',
                transformOrigin: 'top left',
                width: '125%'
              }}>
                {/* <InvoiceTemplate2 invoiceData={""} /> */}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}