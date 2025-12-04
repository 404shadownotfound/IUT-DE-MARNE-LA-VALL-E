// Cloud Providers Quiz Package
const cloudProvidersQuiz = {
  id: 'cloud-providers',
  name: 'AWS vs Azure vs GCP',
  description: 'Match cloud services to their providers',
  icon: '☁️',
  difficulty: 'hard',
  dropZones: [
    { id: 'aws', label: 'AWS', color: '#FF9900', position: [-4, 0, -3] },
    { id: 'azure', label: 'Azure', color: '#0078D4', position: [0, 0, -3] },
    { id: 'gcp', label: 'GCP', color: '#4285F4', position: [4, 0, -3] },
  ],
  items: [
    { id: 1, name: 'S3', correctZone: 'aws', color: '#569A31' },
    { id: 2, name: 'Blob Storage', correctZone: 'azure', color: '#0078D4' },
    { id: 3, name: 'Cloud Storage', correctZone: 'gcp', color: '#4285F4' },
    { id: 4, name: 'Lambda', correctZone: 'aws', color: '#FF9900' },
    { id: 5, name: 'Functions', correctZone: 'azure', color: '#68217A' },
    { id: 6, name: 'Cloud Run', correctZone: 'gcp', color: '#4285F4' },
    { id: 7, name: 'EC2', correctZone: 'aws', color: '#FF9900' },
    { id: 8, name: 'VMs', correctZone: 'azure', color: '#0078D4' },
    { id: 9, name: 'Compute Engine', correctZone: 'gcp', color: '#EA4335' },
  ],
}

export default cloudProvidersQuiz
