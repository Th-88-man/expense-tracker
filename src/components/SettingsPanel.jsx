import { useState } from 'react';

export default function SettingsPanel({ 
  settings, 
  onUpdateSettings, 
  onAddCategory 
}) {
  const [newCategory, setNewCategory] = useState('');

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (newCategory.trim() && !settings.customCategories.includes(newCategory.trim())) {
      onAddCategory(newCategory.trim());
      setNewCategory('');
    }
  };

  return (
    <div className="settings-panel">
      <h2>⚙️ Settings</h2>
      
      <div className="form-group">
        <label>Your Name</label>
        <input 
          type="text" 
          placeholder="e.g. Peter" 
          value={settings.userName} 
          onChange={(e) => onUpdateSettings('userName', e.target.value)} 
        />
      </div>

      <div className="form-group">
        <label>Currency</label>
        <select 
          value={settings.currency} 
          onChange={(e) => onUpdateSettings('currency', e.target.value)}
        >
          <option value="USD">USD ($)</option>
          <option value="EUR">EUR (€)</option>
          <option value="GBP">GBP (£)</option>
          <option value="TZS">TZS (TSh)</option>
          <option value="KES">KES (KSh)</option>
        </select>
      </div>

      <div className="form-row">
        <div className="form-group">    
          <label>Monthly Budget</label>
          <input 
            type="number" 
            value={settings.monthlyBudget || ''} 
            onChange={(e) => onUpdateSettings('monthlyBudget', Number(e.target.value))} 
          />
        </div>
        <div className="form-group">
          <label>Annual Budget</label>
          <input 
            type="number" 
            value={settings.annualBudget || ''} 
            onChange={(e) => onUpdateSettings('annualBudget', Number(e.target.value))} 
          />
        </div>
      </div>

      <div className="form-group">
        <label>Add Custom Category</label>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <input 
            type="text" 
            placeholder="e.g. Rent, Gym" 
            value={newCategory} 
            onChange={(e) => setNewCategory(e.target.value)} 
          />
          <button onClick={handleAddCategory} className="btn-primary" style={{ width: 'auto' }}>Add</button>
        </div>
        <div className="category-tags">
          {settings.customCategories.map(cat => (
            <span key={cat} className="tag">{cat}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
