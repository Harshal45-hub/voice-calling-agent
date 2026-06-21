import React, { useState, useEffect } from 'react';
import { Search, Filter, Download, Play, Pause, Copy, CheckCircle, XCircle } from 'lucide-react';

const TranscriptViewer = () => {
  const [transcripts, setTranscripts] = useState([]);
  const [selectedTranscript, setSelectedTranscript] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');
  const [isPlaying, setIsPlaying] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  // Mock data - replace with real API when backend is ready
  const mockTranscripts = [
    {
      id: 'TR-001',
      callId: 'CALL-2024-001',
      date: '2024-01-15 10:30:00',
      duration: '5:30',
      customer: 'John Doe',
      agent: 'AI Agent v2',
      sentiment: 'positive',
      summary: 'Customer inquired about billing issues. AI agent resolved the problem successfully.',
      confidence: 0.92,
      language: 'en-US',
      transcript: `[AI Agent]: Hello! Thank you for calling. How can I assist you today?
[Customer]: Hi, I'm having issues with my monthly bill.
[AI Agent]: I'd be happy to help with that. Could you provide your account number?
[Customer]: It's ACCT-789123.
[AI Agent]: Thank you. I see there was a double charge on January 10th. I've issued a refund which will appear in 3-5 business days.
[Customer]: That's great, thank you!
[AI Agent]: Is there anything else I can help you with today?
[Customer]: No, that's all. Thanks for your help!
[AI Agent]: You're welcome! Have a great day!`,
      keywords: ['billing', 'refund', 'account'],
      tags: ['billing', 'resolved', 'satisfied']
    },
    {
      id: 'TR-002',
      callId: 'CALL-2024-002',
      date: '2024-01-15 14:45:00',
      duration: '3:15',
      customer: 'Jane Smith',
      agent: 'AI Agent v2',
      sentiment: 'neutral',
      summary: 'Customer asked about service hours. Information provided.',
      confidence: 0.88,
      language: 'en-US',
      transcript: `[AI Agent]: Good afternoon! How may I assist you?
[Customer]: What are your business hours?
[AI Agent]: We're open Monday to Friday from 9 AM to 6 PM, and Saturday from 10 AM to 4 PM.
[Customer]: Thanks for the information.
[AI Agent]: You're welcome! Is there anything else you'd like to know?`,
      keywords: ['hours', 'business', 'schedule'],
      tags: ['information', 'quick']
    },
    {
      id: 'TR-003',
      callId: 'CALL-2024-003',
      date: '2024-01-14 16:20:00',
      duration: '8:45',
      customer: 'Robert Johnson',
      agent: 'AI Agent v1',
      sentiment: 'negative',
      summary: 'Technical support issue. Customer escalated to human agent.',
      confidence: 0.75,
      language: 'en-GB',
      transcript: `[AI Agent]: Hello! Technical support, how can I help?
[Customer]: My app keeps crashing when I try to upload files.
[AI Agent]: I understand. Have you tried clearing the cache?
[Customer]: Yes, I did that already.
[AI Agent]: What version of the app are you using?
[Customer]: Version 2.4.1
[AI Agent]: Let me check for known issues... [pause] I see there's a bug in that version. Can you update to 2.4.2?
[Customer]: I already have the latest version.
[AI Agent]: I'll need to transfer you to a human technician for further assistance.`,
      keywords: ['crashing', 'technical', 'bug', 'escalated'],
      tags: ['technical', 'escalated', 'bug']
    }
  ];

  // Load mock data on component mount
  useEffect(() => {
    setTranscripts(mockTranscripts);
    if (mockTranscripts.length > 0) {
      setSelectedTranscript(mockTranscripts[0]);
    }
  }, []);

  // Filter transcripts based on search and filter
  const filteredTranscripts = transcripts.filter(transcript => {
    const matchesSearch = 
      transcript.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transcript.callId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transcript.summary.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = 
      filter === 'all' || 
      filter === transcript.sentiment ||
      (filter === 'escalated' && transcript.tags.includes('escalated'));
    
    return matchesSearch && matchesFilter;
  });

  const handleCopyTranscript = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownloadTranscript = (transcript) => {
    const element = document.createElement('a');
    const file = new Blob([transcript.transcript], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `transcript-${transcript.callId}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const getSentimentColor = (sentiment) => {
    switch(sentiment) {
      case 'positive': return 'bg-green-100 text-green-800 border-green-300';
      case 'negative': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    }
  };

  const getSentimentIcon = (sentiment) => {
    switch(sentiment) {
      case 'positive': return <CheckCircle className="w-4 h-4" />;
      case 'negative': return <XCircle className="w-4 h-4" />;
      default: return null;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-blue-950">Call Transcripts</h1>
          <p className="text-gray-600">View and analyze AI agent call conversations</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="px-3 py-1 bg-blue-100 text-blue-950 rounded-full text-sm">
            {transcripts.length} transcripts
          </div>
          <button 
            onClick={() => console.log('Refresh')}
            className="px-4 py-2  bg-blue-100 rounded-md text-blue-950 hover:bg-gray-200"
          >
            Refresh
          </button>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-black" />
          <input
            type="text"
            placeholder="Search transcripts by customer, call ID, or content..."
            className="w-full pl-10 pr-4 py-2 border rounded-md"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex gap-2">
          <select
            className="border rounded-md px-3 py-2 text-black"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All Sentiments</option>
            <option value="positive">Positive</option>
            <option value="neutral">Neutral</option>
            <option value="negative">Negative</option>
            <option value="escalated">Escalated Calls</option>
          </select>
          
          <button className="flex items-center gap-2 px-4 py-2 border rounded-md hover:bg-gray-50 text-black">
            <Filter className="w-4 h-4" />
            More Filters
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Transcripts List */}
        <div className="lg:w-1/3 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="font-semibold text-black">Recent Calls</h2>
            <span className="text-sm text-gray-800">
              Showing {filteredTranscripts.length} of {transcripts.length}
            </span>
          </div>
          
          <div className="space-y-3 max-h-600px overflow-y-auto">
            {filteredTranscripts.map(transcript => (
              <div
                key={transcript.id}
                className={`p-4 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
                  selectedTranscript?.id === transcript.id 
                    ? 'bg-blue-50 border-blue-300' 
                    : 'hover:bg-gray-50'
                }`}
                onClick={() => setSelectedTranscript(transcript)}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-medium">{transcript.customer}</div>
                    <div className="text-sm text-gray-500">{transcript.callId}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded-full text-xs border flex items-center gap-1 ${getSentimentColor(transcript.sentiment)}`}>
                      {getSentimentIcon(transcript.sentiment)}
                      {transcript.sentiment}
                    </span>
                  </div>
                </div>
                
                <div className="mt-2 text-sm text-gray-600 line-clamp-2">
                  {transcript.summary}
                </div>
                
                <div className="mt-3 flex justify-between text-xs text-gray-900">
                  <span>{transcript.date}</span>
                  <span>{transcript.duration}</span>
                </div>
                
                <div className="mt-2 flex flex-wrap gap-1">
                  {transcript.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="px-2 py-0.5 bg-gray-100 rounded text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Transcript Detail */}
        <div className="lg:w-2/3">
          {selectedTranscript ? (
            <div className="border rounded-lg p-6 space-y-6">
              {/* Header */}
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-bold text-black">{selectedTranscript.customer}</h2>
                  <div className="text-gray-900">{selectedTranscript.callId}</div>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-sm text-black">
                      <strong>Date:</strong> {selectedTranscript.date}
                    </span>
                    <span className="text-sm text-black">
                      <strong>Duration:</strong> {selectedTranscript.duration}
                    </span>
                    <span className="text-sm text-black">
                      <strong>Confidence:</strong> {(selectedTranscript.confidence * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <button
                    onClick={() => handleCopyTranscript(selectedTranscript.id, selectedTranscript.transcript)}
                    className="flex items-center gap-2 px-3 py-2 text-black border rounded-md hover:bg-gray-50"
                  >
                    {copiedId === selectedTranscript.id ? (
                      <>Copied!</>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-black" />
                        Copy
                      </>
                    )}
                  </button>
                  
                  <button
                    onClick={() => handleDownloadTranscript(selectedTranscript)}
                    className="flex items-center text-black gap-2 px-3 py-2 border rounded-md hover:bg-gray-50"
                  >
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                  
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-4 h-4 text-black" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 text-black" />
                        Play Audio
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Summary & Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-500">Sentiment</div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`px-2 py-1 rounded-full text-sm ${getSentimentColor(selectedTranscript.sentiment)}`}>
                      {selectedTranscript.sentiment}
                    </span>
                  </div>
                </div>
                
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-900">Language</div>
                  <div className="font-medium mt-1 text-black">{selectedTranscript.language}</div>
                </div>
                
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-900">Agent Version</div>
                  <div className="font-medium mt-1 text-black">{selectedTranscript.agent}</div>
                </div>
              </div>

              {/* Keywords */}
              <div>
                <h3 className="font-semibold mb-2 text-black">Keywords Detected</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedTranscript.keywords.map(keyword => (
                    <span key={keyword} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>

              {/* Full Transcript */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-semibold text-black">Full Transcript</h3>
                  <div className="text-sm text-black">
                    {selectedTranscript.transcript.split('\n').length} lines
                  </div>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg font-mono text-sm whitespace-pre-line max-h-400px overflow-y-auto">
                  {selectedTranscript.transcript}
                </div>
              </div>

              {/* Analysis Section */}
              <div>
                <h3 className="font-semibold mb-2 text-black">AI Analysis</h3>
                <div className="bg-white border p-4 rounded-lg">
                  <div className="font-medium mb-2 text-black">Summary:</div>
                  <p className="text-gray-900">{selectedTranscript.summary}</p>
                  
                  <div className="mt-4 font-medium mb-2 text-black">Tags:</div>
                  <div className="flex flex-wrap gap-2">
                    {selectedTranscript.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 text-black bg-gray-100 rounded-full text-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="border rounded-lg p-12 text-center">
              <div className="text-gray-400 mb-4">No transcript selected</div>
              <p className="text-gray-600">Select a transcript from the list to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TranscriptViewer;