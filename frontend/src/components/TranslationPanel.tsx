import './TranslationPanel.css';

interface TranslationPanelProps {
  translation: string;
  explanation: string;
  originalText: string;
  onClose: () => void;
}

export const TranslationPanel = ({ translation, explanation, originalText, onClose }: TranslationPanelProps) => {
  return (
    <div className="translation-panel">
      <div className="translation-header">
        <h3>Traduction et explication</h3>
        <button className="close-button" onClick={onClose}>✕</button>
      </div>

      <div className="translation-content">
        <div className="original-text">
          <label>Texte original :</label>
          <p>{originalText}</p>
        </div>

        <div className="translation-section">
          <label>📝 Traduction :</label>
          <p className="translation-text">{translation}</p>
        </div>

        <div className="explanation-section">
          <label>💡 Explication :</label>
          <p className="explanation-text">{explanation}</p>
        </div>
      </div>
    </div>
  );
};
