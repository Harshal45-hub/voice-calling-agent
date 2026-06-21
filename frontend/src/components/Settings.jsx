import React, { useState, useEffect } from 'react';

const Settings = ({ settings, onUpdateSettings, loading }) => {
  const [localSettings, setLocalSettings] = useState({
    voice_model: "en-US-Standard-B",
    speaking_rate: 1.0,
    record_calls: true,
    auto_summarize: true,
    language: "en-US"
  });
  const [isEditing, setIsEditing] = useState(false);

  // Update local settings when props change
  useEffect(() => {
    if (settings && Object.keys(settings).length > 0) {
      setLocalSettings(settings);
    }
  }, [settings]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setLocalSettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : 
              type === 'number' ? parseFloat(value) : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdateSettings(localSettings);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setLocalSettings(settings || {
      voice_model: "en-US-Standard-B",
      speaking_rate: 1.0,
      record_calls: true,
      auto_summarize: true,
      language: "en-US"
    });
  };

  if (loading) {
    return (
      <div className="bg-gray-800 rounded-lg p-6">
        <h3 className="text-xl font-semibold mb-6">Agent Settings</h3>
        <div className="flex justify-center items-center h-64">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500 mb-4"></div>
            <p className="text-gray-400">Loading settings...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 rounded-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold">Agent Settings</h3>
        <div className="flex space-x-2">
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition duration-200"
              disabled={loading}
            >
              Edit Settings
            </button>
          ) : (
            <>
              <button
                onClick={handleCancel}
                className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded-lg transition duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg transition duration-200"
              >
                Save
              </button>
            </>
          )}
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="space-y-6">
          {/* Language Settings */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Language
            </label>
            <select
              name="language"
              value={localSettings.language || "en-US"}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full p-3 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:outline-none disabled:opacity-50"
            >
              <option value="en-US">English (US)</option>
              <option value="en-GB">English (UK)</option>
              <option value="es-ES">Spanish</option>
              <option value="fr-FR">French</option>
              <option value="de-DE">German</option>
              <option value="ja-JP">Japanese</option>
            </select>
          </div>

          {/* Voice Model */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Voice Model
            </label>
            <select
              name="voice_model"
              value={localSettings.voice_model || "en-US-Standard-B"}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full p-3 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:outline-none disabled:opacity-50"
            >
              <optgroup label="Standard Voices">
                <option value="en-US-Standard-A">Standard A (Male)</option>
                <option value="en-US-Standard-B">Standard B (Female)</option>
                <option value="en-US-Standard-C">Standard C (Female)</option>
                <option value="en-US-Standard-D">Standard D (Male)</option>
              </optgroup>
              <optgroup label="Neural Voices">
                <option value="en-US-Neural2-A">Neural A (Male)</option>
                <option value="en-US-Neural2-B">Neural B (Female)</option>
                <option value="en-US-Neural2-C">Neural C (Female)</option>
                <option value="en-US-Neural2-D">Neural D (Male)</option>
              </optgroup>
              <optgroup label="WaveNet Voices">
                <option value="en-US-Wavenet-A">WaveNet A (Male)</option>
                <option value="en-US-Wavenet-B">WaveNet B (Female)</option>
                <option value="en-US-Wavenet-C">WaveNet C (Female)</option>
                <option value="en-US-Wavenet-D">WaveNet D (Male)</option>
              </optgroup>
            </select>
            <p className="text-xs text-gray-400 mt-1">
              {localSettings.voice_model?.includes('Neural') ? 'Neural (High Quality)' : 
               localSettings.voice_model?.includes('Wavenet') ? 'WaveNet (Premium)' : 'Standard (Basic)'}
            </p>
          </div>

          {/* Speaking Rate */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium">
                Speaking Rate
              </label>
              <span className="text-sm bg-blue-900 text-blue-200 px-2 py-1 rounded">
                {localSettings.speaking_rate?.toFixed(1)}x
              </span>
            </div>
            <input
              type="range"
              name="speaking_rate"
              min="0.25"
              max="4.0"
              step="0.25"
              value={localSettings.speaking_rate || 1.0}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer disabled:opacity-50"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>0.25x (Slow)</span>
              <span>1.0x (Normal)</span>
              <span>4.0x (Fast)</span>
            </div>
          </div>

          {/* Audio Quality */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Audio Quality
            </label>
            <select
              name="audio_quality"
              value={localSettings.audio_quality || "standard"}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full p-3 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:outline-none disabled:opacity-50"
            >
              <option value="standard">Standard (8kHz)</option>
              <option value="hd">HD (16kHz)</option>
              <option value="studio">Studio (48kHz)</option>
            </select>
          </div>

          {/* Checkbox Settings */}
          <div className="space-y-3 p-4 bg-gray-900/30 rounded-lg">
            <h4 className="font-medium text-gray-300">Call Features</h4>
            
            <label className="flex items-center justify-between p-2 hover:bg-gray-800/50 rounded cursor-pointer">
              <div>
                <span className="font-medium">Record Calls</span>
                <p className="text-xs text-gray-400">Save call recordings for training and quality assurance</p>
              </div>
              <input
                type="checkbox"
                name="record_calls"
                checked={localSettings.record_calls || false}
                onChange={handleChange}
                disabled={!isEditing}
                className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 disabled:opacity-50"
              />
            </label>

            <label className="flex items-center justify-between p-2 hover:bg-gray-800/50 rounded cursor-pointer">
              <div>
                <span className="font-medium">Auto-Summarize</span>
                <p className="text-xs text-gray-400">Generate call summaries automatically after each call</p>
              </div>
              <input
                type="checkbox"
                name="auto_summarize"
                checked={localSettings.auto_summarize || false}
                onChange={handleChange}
                disabled={!isEditing}
                className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 disabled:opacity-50"
              />
            </label>

            <label className="flex items-center justify-between p-2 hover:bg-gray-800/50 rounded cursor-pointer">
              <div>
                <span className="font-medium">Real-time Transcription</span>
                <p className="text-xs text-gray-400">Show live transcription during calls</p>
              </div>
              <input
                type="checkbox"
                name="real_time_transcription"
                checked={localSettings.real_time_transcription || true}
                onChange={handleChange}
                disabled={!isEditing}
                className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 disabled:opacity-50"
              />
            </label>

            <label className="flex items-center justify-between p-2 hover:bg-gray-800/50 rounded cursor-pointer">
              <div>
                <span className="font-medium">Sentiment Analysis</span>
                <p className="text-xs text-gray-400">Analyze caller sentiment during conversations</p>
              </div>
              <input
                type="checkbox"
                name="sentiment_analysis"
                checked={localSettings.sentiment_analysis || false}
                onChange={handleChange}
                disabled={!isEditing}
                className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 disabled:opacity-50"
              />
            </label>
          </div>

          {/* Advanced Settings */}
          <div className="space-y-3 p-4 bg-gray-900/30 rounded-lg">
            <h4 className="font-medium text-gray-300">Advanced Settings</h4>
            
            <div>
              <label className="block text-sm font-medium mb-2">
                Response Delay (seconds)
              </label>
              <input
                type="number"
                name="response_delay"
                min="0"
                max="5"
                step="0.1"
                value={localSettings.response_delay || 0.5}
                onChange={handleChange}
                disabled={!isEditing}
                className="w-full p-3 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:outline-none disabled:opacity-50"
              />
              <p className="text-xs text-gray-400 mt-1">Time before AI responds (simulates thinking)</p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Max Call Duration (minutes)
              </label>
              <input
                type="number"
                name="max_duration"
                min="1"
                max="60"
                value={localSettings.max_duration || 30}
                onChange={handleChange}
                disabled={!isEditing}
                className="w-full p-3 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:outline-none disabled:opacity-50"
              />
            </div>
          </div>

          {/* Save Button for Edit Mode */}
          {isEditing && (
            <div className="sticky bottom-0 pt-4 bg-gray-800 border-t border-gray-700">
              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="flex-1 py-3 bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded-lg transition duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition duration-200"
                >
                  Save Changes
                </button>
              </div>
            </div>
          )}
        </div>
      </form>

      {/* Current Settings Display (Read-only mode) */}
      {!isEditing && (
        <div className="mt-6 pt-6 border-t border-gray-700">
          <h4 className="font-medium text-gray-300 mb-3">Current Configuration</h4>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="bg-gray-900/30 p-3 rounded">
              <span className="text-gray-400">Voice:</span>
              <p className="font-medium">
                {localSettings.voice_model?.includes('Standard-B') ? 'Standard Female' :
                 localSettings.voice_model?.includes('Standard-A') ? 'Standard Male' :
                 localSettings.voice_model?.replace('en-US-', '')}
              </p>
            </div>
            <div className="bg-gray-900/30 p-3 rounded">
              <span className="text-gray-400">Rate:</span>
              <p className="font-medium">{localSettings.speaking_rate?.toFixed(1)}x</p>
            </div>
            <div className="bg-gray-900/30 p-3 rounded">
              <span className="text-gray-400">Recording:</span>
              <p className={`font-medium ${localSettings.record_calls ? 'text-green-400' : 'text-red-400'}`}>
                {localSettings.record_calls ? 'Enabled' : 'Disabled'}
              </p>
            </div>
            <div className="bg-gray-900/30 p-3 rounded">
              <span className="text-gray-400">Auto-Summary:</span>
              <p className={`font-medium ${localSettings.auto_summarize ? 'text-green-400' : 'text-red-400'}`}>
                {localSettings.auto_summarize ? 'Enabled' : 'Disabled'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;