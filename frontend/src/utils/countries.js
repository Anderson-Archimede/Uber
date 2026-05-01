// List of countries with their flags and dial codes for international phone input
export const COUNTRIES = [
  { code: 'CA', flag: '🇨🇦', dial: '+1', name: 'Canada', maxLen: 10, format: (d) => d.replace(/(\d{3})(\d{0,3})(\d{0,4})/, (_, a, b, c) => [a, b, c].filter(Boolean).join(' ')) },
  { code: 'US', flag: '🇺🇸', dial: '+1', name: 'United States', maxLen: 10, format: (d) => d.replace(/(\d{3})(\d{0,3})(\d{0,4})/, (_, a, b, c) => [a, b, c].filter(Boolean).join(' ')) },
  { code: 'FR', flag: '🇫🇷', dial: '+33', name: 'France', maxLen: 9, format: (d) => d.replace(/(\d{1})(\d{0,2})(\d{0,2})(\d{0,2})(\d{0,2})/, (_, a, b, c, e, f) => [a, b, c, e, f].filter(Boolean).join(' ')) },
  { code: 'GB', flag: '🇬🇧', dial: '+44', name: 'United Kingdom', maxLen: 10, format: (d) => d.replace(/(\d{4})(\d{0,3})(\d{0,3})/, (_, a, b, c) => [a, b, c].filter(Boolean).join(' ')) },
  { code: 'DE', flag: '🇩🇪', dial: '+49', name: 'Deutschland', maxLen: 11, format: (d) => d.replace(/(\d{3})(\d{0,4})(\d{0,4})/, (_, a, b, c) => [a, b, c].filter(Boolean).join(' ')) },
  { code: 'ES', flag: '🇪🇸', dial: '+34', name: 'España', maxLen: 9, format: (d) => d.replace(/(\d{3})(\d{0,3})(\d{0,3})/, (_, a, b, c) => [a, b, c].filter(Boolean).join(' ')) },
  { code: 'IT', flag: '🇮🇹', dial: '+39', name: 'Italia', maxLen: 10, format: (d) => d.replace(/(\d{3})(\d{0,3})(\d{0,4})/, (_, a, b, c) => [a, b, c].filter(Boolean).join(' ')) },
  { code: 'BE', flag: '🇧🇪', dial: '+32', name: 'Belgique', maxLen: 9, format: (d) => d.replace(/(\d{3})(\d{0,2})(\d{0,2})(\d{0,2})/, (_, a, b, c, e) => [a, b, c, e].filter(Boolean).join(' ')) },
  { code: 'CH', flag: '🇨🇭', dial: '+41', name: 'Suisse', maxLen: 9, format: (d) => d.replace(/(\d{2})(\d{0,3})(\d{0,2})(\d{0,2})/, (_, a, b, c, e) => [a, b, c, e].filter(Boolean).join(' ')) },
  { code: 'NL', flag: '🇳🇱', dial: '+31', name: 'Nederland', maxLen: 9, format: (d) => d.replace(/(\d{1})(\d{0,4})(\d{0,4})/, (_, a, b, c) => [a, b, c].filter(Boolean).join(' ')) },
  { code: 'PT', flag: '🇵🇹', dial: '+351', name: 'Portugal', maxLen: 9, format: (d) => d.replace(/(\d{3})(\d{0,3})(\d{0,3})/, (_, a, b, c) => [a, b, c].filter(Boolean).join(' ')) },
  { code: 'IE', flag: '🇮🇪', dial: '+353', name: 'Ireland', maxLen: 9, format: (d) => d.replace(/(\d{2})(\d{0,3})(\d{0,4})/, (_, a, b, c) => [a, b, c].filter(Boolean).join(' ')) },
  { code: 'MX', flag: '🇲🇽', dial: '+52', name: 'México', maxLen: 10, format: (d) => d.replace(/(\d{2})(\d{0,4})(\d{0,4})/, (_, a, b, c) => [a, b, c].filter(Boolean).join(' ')) },
  { code: 'BR', flag: '🇧🇷', dial: '+55', name: 'Brasil', maxLen: 11, format: (d) => d.replace(/(\d{2})(\d{0,5})(\d{0,4})/, (_, a, b, c) => [a, b, c].filter(Boolean).join(' ')) },
  { code: 'AU', flag: '🇦🇺', dial: '+61', name: 'Australia', maxLen: 9, format: (d) => d.replace(/(\d{3})(\d{0,3})(\d{0,3})/, (_, a, b, c) => [a, b, c].filter(Boolean).join(' ')) },
  { code: 'JP', flag: '🇯🇵', dial: '+81', name: '日本', maxLen: 10, format: (d) => d.replace(/(\d{2})(\d{0,4})(\d{0,4})/, (_, a, b, c) => [a, b, c].filter(Boolean).join(' ')) },
  { code: 'IN', flag: '🇮🇳', dial: '+91', name: 'India', maxLen: 10, format: (d) => d.replace(/(\d{5})(\d{0,5})/, (_, a, b) => [a, b].filter(Boolean).join(' ')) },
  { code: 'MA', flag: '🇲🇦', dial: '+212', name: 'Maroc', maxLen: 9, format: (d) => d.replace(/(\d{1})(\d{0,2})(\d{0,2})(\d{0,2})(\d{0,2})/, (_, a, b, c, e, f) => [a, b, c, e, f].filter(Boolean).join(' ')) },
  { code: 'TN', flag: '🇹🇳', dial: '+216', name: 'Tunisie', maxLen: 8, format: (d) => d.replace(/(\d{2})(\d{0,3})(\d{0,3})/, (_, a, b, c) => [a, b, c].filter(Boolean).join(' ')) },
  { code: 'SN', flag: '🇸🇳', dial: '+221', name: 'Sénégal', maxLen: 9, format: (d) => d.replace(/(\d{2})(\d{0,3})(\d{0,2})(\d{0,2})/, (_, a, b, c, e) => [a, b, c, e].filter(Boolean).join(' ')) },
];

export const findCountry = (code) => COUNTRIES.find(c => c.code === code) || COUNTRIES[0];
