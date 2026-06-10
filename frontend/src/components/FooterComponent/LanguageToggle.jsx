import "./MandiPrices.css";
const LanguageToggle = ({ lang, setLang }) => {
  return (
    <button onClick={() => setLang(lang === "en" ? "hi" : "en")}>
      {lang === "en" ? "हिंदी" : "English"}
    </button>
  );
};

export default LanguageToggle;
