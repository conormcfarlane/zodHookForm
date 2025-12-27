import "./App.css";
import ContactForm from "./Components/ContactForm";
import SuccessMessage from "./Components/SuccessMessage";
function App({}) {
  return (
    <>
      <div
        style={{ backgroundColor: "var(--clr-green200-hsl)" }}
        className="min-h-screen px-4 py-8"
      >

        
        <div className="relative z-1">
          <ContactForm />
        </div>
      </div>
    </>
  );
}

export default App;
