import { useState, useEffect, useRef } from 'react';
import './MyModules.css';

// Change this if your Express server runs on a different port
const API_BASE_URL = 'http://localhost:3000';

function MyModules() {
  const [modules, setModules] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const fileInputRef = useRef(null);

  // Load existing modules when the page first opens
  useEffect(() => {
    fetchModules();
  }, []);

  async function fetchModules() {
    try {
      const response = await fetch(`${API_BASE_URL}/api/modules`);
      if (!response.ok) throw new Error('Failed to load modules');
      const data = await response.json();
      setModules(data);
    } catch (err) {
      // Backend route may not exist yet — fail quietly for now
      console.log('Could not fetch modules (backend may not be ready yet):', err.message);
    }
  }

  function handleUploadClick() {
    fileInputRef.current.click();
  }

  async function handleFileSelected(event) {
    const file = event.target.files[0];
    if (!file) return;

    setUploadError('');
    setIsUploading(true);

    // Optimistically show the module in the list right away
    const tempId = `temp-${Date.now()}`;
    const optimisticModule = {
      id: tempId,
      name: file.name,
      status: 'uploading',
      questionCount: null,
    };
    setModules((prev) => [optimisticModule, ...prev]);

    try {
      const formData = new FormData();
      formData.append('module', file);

      const response = await fetch(`${API_BASE_URL}/api/modules/upload`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Upload failed');

      const savedModule = await response.json();

      // Replace the optimistic entry with the real one from the server
      setModules((prev) =>
        prev.map((m) => (m.id === tempId ? savedModule : m))
      );
    } catch (err) {
      console.error('Upload error:', err);
      setUploadError(
        'Could not upload module. Make sure the backend is running and the upload endpoint exists.'
      );
      // Mark the optimistic entry as failed instead of removing it silently
      setModules((prev) =>
        prev.map((m) => (m.id === tempId ? { ...m, status: 'failed' } : m))
      );
    } finally {
      setIsUploading(false);
      event.target.value = ''; // allow re-selecting the same file later
    }
  }

  function statusLabel(status) {
    switch (status) {
      case 'uploading':
        return 'Uploading...';
      case 'generating':
        return 'Generating questions...';
      case 'ready':
        return 'Ready';
      case 'failed':
        return 'Upload failed';
      default:
        return status;
    }
  }

  return (
    <div className="modules-page">
      <div className="modules-header">
        <div>
          <h1>My modules</h1>
          <p className="modules-subtext">
            Upload course material and let OceanSurf AI turn it into a questionnaire.
          </p>
        </div>
        <button
          className="upload-button"
          onClick={handleUploadClick}
          disabled={isUploading}
        >
          {isUploading ? 'Uploading...' : '+ Upload module'}
        </button>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileSelected}
          accept=".pdf,.doc,.docx,.ppt,.pptx"
          style={{ display: 'none' }}
        />
      </div>

      {uploadError && <p className="upload-error">{uploadError}</p>}

      <div className="modules-list">
        {modules.length === 0 && (
          <div className="modules-empty">
            <p>No modules uploaded yet.</p>
            <p className="modules-empty-sub">Upload your first one to get started.</p>
          </div>
        )}

        {modules.map((module) => (
          <div key={module.id} className="module-card">
            <div className="module-info">
              <span className="module-icon">📄</span>
              <div>
                <p className="module-name">{module.name}</p>
                {module.questionCount != null && (
                  <p className="module-meta">{module.questionCount} questions generated</p>
                )}
              </div>
            </div>
            <span className={`module-status status-${module.status}`}>
              {statusLabel(module.status)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyModules;