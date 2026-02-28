import { useResumeStore } from '../../store/resumeStore';
import './TemplatePicker.css';

const templates = [
  {
    id: 'classic',
    name: 'Classic',
    description: 'Traditional single-column'
  },
  {
    id: 'modern',
    name: 'Modern',
    description: 'Two-column with sidebar'
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Clean and spacious'
  }
];

const colors = [
  { id: 'teal', value: 'hsl(168, 60%, 40%)', name: 'Teal' },
  { id: 'navy', value: 'hsl(220, 60%, 35%)', name: 'Navy' },
  { id: 'burgundy', value: 'hsl(345, 60%, 35%)', name: 'Burgundy' },
  { id: 'forest', value: 'hsl(150, 50%, 30%)', name: 'Forest' },
  { id: 'charcoal', value: 'hsl(0, 0%, 25%)', name: 'Charcoal' }
];

function TemplatePicker() {
  const { selectedTemplate, selectedColor, setTemplate, setColor } = useResumeStore();
  
  // Safety checks
  const safeTemplate = selectedTemplate || 'classic';
  const safeColor = selectedColor || 'teal';

  return (
    <div className="template-picker">
      <div className="picker-section">
        <h3 className="picker-title">Template</h3>
        <div className="template-thumbnails">
          {templates.map((template) => (
            <button
              key={template.id}
              className={`template-thumb ${safeTemplate === template.id ? 'active' : ''}`}
              onClick={() => setTemplate(template.id)}
              aria-label={`Select ${template.name} template`}
            >
              <div className="thumb-preview">
                <TemplateThumbnail type={template.id} />
              </div>
              {safeTemplate === template.id && (
                <div className="thumb-checkmark">✓</div>
              )}
              <div className="thumb-label">{template.name}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="picker-section">
        <h3 className="picker-title">Color Theme</h3>
        <div className="color-picker">
          {colors.map((color) => (
            <button
              key={color.id}
              className={`color-circle ${safeColor === color.id ? 'active' : ''}`}
              style={{ backgroundColor: color.value }}
              onClick={() => setColor(color.id)}
              aria-label={`Select ${color.name} color`}
              title={color.name}
            >
              {safeColor === color.id && (
                <span className="color-checkmark">✓</span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function TemplateThumbnail({ type }) {
  if (type === 'classic') {
    return (
      <svg viewBox="0 0 100 120" className="thumb-svg">
        <rect x="10" y="10" width="80" height="8" fill="#333" />
        <rect x="10" y="22" width="80" height="1" fill="#999" />
        <rect x="10" y="28" width="80" height="3" fill="#666" />
        <rect x="10" y="34" width="60" height="2" fill="#999" />
        <rect x="10" y="38" width="70" height="2" fill="#999" />
        <rect x="10" y="45" width="80" height="1" fill="#999" />
        <rect x="10" y="51" width="80" height="3" fill="#666" />
        <rect x="10" y="57" width="65" height="2" fill="#999" />
        <rect x="10" y="61" width="55" height="2" fill="#999" />
        <rect x="10" y="68" width="80" height="1" fill="#999" />
        <rect x="10" y="74" width="80" height="3" fill="#666" />
        <rect x="10" y="80" width="70" height="2" fill="#999" />
      </svg>
    );
  }

  if (type === 'modern') {
    return (
      <svg viewBox="0 0 100 120" className="thumb-svg">
        <rect x="5" y="5" width="30" height="110" fill="#e0e0e0" />
        <rect x="8" y="10" width="24" height="4" fill="#666" />
        <rect x="8" y="18" width="20" height="2" fill="#999" />
        <rect x="8" y="22" width="18" height="2" fill="#999" />
        <rect x="8" y="30" width="24" height="3" fill="#666" />
        <rect x="8" y="36" width="10" height="2" fill="#999" />
        <rect x="8" y="40" width="12" height="2" fill="#999" />
        <rect x="40" y="10" width="50" height="6" fill="#333" />
        <rect x="40" y="22" width="50" height="3" fill="#666" />
        <rect x="40" y="28" width="45" height="2" fill="#999" />
        <rect x="40" y="32" width="40" height="2" fill="#999" />
        <rect x="40" y="40" width="50" height="3" fill="#666" />
        <rect x="40" y="46" width="42" height="2" fill="#999" />
      </svg>
    );
  }

  if (type === 'minimal') {
    return (
      <svg viewBox="0 0 100 120" className="thumb-svg">
        <rect x="15" y="15" width="70" height="6" fill="#333" />
        <rect x="15" y="30" width="70" height="3" fill="#666" />
        <rect x="15" y="36" width="60" height="2" fill="#999" />
        <rect x="15" y="40" width="55" height="2" fill="#999" />
        <rect x="15" y="52" width="70" height="3" fill="#666" />
        <rect x="15" y="58" width="50" height="2" fill="#999" />
        <rect x="15" y="62" width="58" height="2" fill="#999" />
        <rect x="15" y="74" width="70" height="3" fill="#666" />
        <rect x="15" y="80" width="45" height="2" fill="#999" />
        <rect x="15" y="84" width="52" height="2" fill="#999" />
      </svg>
    );
  }

  return null;
}

export default TemplatePicker;
