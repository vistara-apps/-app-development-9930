import React, { useState } from 'react'
import { 
  Key, 
  Copy, 
  Eye, 
  EyeOff, 
  Plus, 
  Trash2, 
  ExternalLink,
  Shield,
  Activity
} from 'lucide-react'
import DashboardCard from '../components/DashboardCard'

const mockAPIKeys = [
  {
    id: '1',
    name: 'Production API',
    key: 'ff_prod_1234567890abcdef',
    permissions: ['read', 'write'],
    lastUsed: '2 hours ago',
    requests: 1247,
    status: 'active'
  },
  {
    id: '2',
    name: 'Development API', 
    key: 'ff_dev_abcdef1234567890',
    permissions: ['read'],
    lastUsed: '1 day ago',
    requests: 89,
    status: 'active'
  },
  {
    id: '3',
    name: 'Client Portal',
    key: 'ff_client_567890abcdef1234',
    permissions: ['read'],
    lastUsed: '3 days ago',
    requests: 342,
    status: 'inactive'
  }
]

const mockWorkflowAPIs = [
  {
    id: '1',
    name: 'Customer Support Bot',
    endpoint: '/api/v1/workflows/customer-support',
    method: 'POST',
    calls: 1847,
    revenue: '$184.70',
    status: 'active'
  },
  {
    id: '2',
    name: 'Content Generator',
    endpoint: '/api/v1/workflows/content-gen',
    method: 'POST', 
    calls: 892,
    revenue: '$89.20',
    status: 'active'
  },
  {
    id: '3',
    name: 'Data Processor',
    endpoint: '/api/v1/workflows/data-process',
    method: 'POST',
    calls: 156,
    revenue: '$15.60',
    status: 'draft'
  }
]

export default function APIManagement() {
  const [showCreateKey, setShowCreateKey] = useState(false)
  const [visibleKeys, setVisibleKeys] = useState(new Set())
  const [newKeyName, setNewKeyName] = useState('')
  const [newKeyPermissions, setNewKeyPermissions] = useState(['read'])

  const toggleKeyVisibility = (keyId) => {
    const newVisible = new Set(visibleKeys)
    if (newVisible.has(keyId)) {
      newVisible.delete(keyId)
    } else {
      newVisible.add(keyId)
    }
    setVisibleKeys(newVisible)
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    alert('Copied to clipboard!')
  }

  const createAPIKey = () => {
    // In a real app, this would create a new API key
    console.log('Creating API key:', { name: newKeyName, permissions: newKeyPermissions })
    setShowCreateKey(false)
    setNewKeyName('')
    setNewKeyPermissions(['read'])
    alert('API key created successfully!')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="animate-fade-in">
        <h1 className="text-3xl font-bold text-text-primary mb-2">API Management</h1>
        <p className="text-text-secondary">Manage API keys and workflow endpoints.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-slide-up">
        <DashboardCard
          title="Total API Calls"
          value="2,895"
          subtitle="This month"
          icon={Activity}
          trend={{ type: 'up', value: '+15%' }}
        />
        
        <DashboardCard
          title="Active Keys"
          value="2"
          subtitle="3 total keys"
          icon={Key}
        />
        
        <DashboardCard
          title="API Revenue"
          value="$289.50"
          subtitle="Current month"
          icon={Shield}
          trend={{ type: 'up', value: '+22%' }}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* API Keys */}
        <DashboardCard title="API Keys">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-text-secondary">
                Manage your API keys for workflow access
              </p>
              <button 
                onClick={() => setShowCreateKey(true)}
                className="btn-primary text-sm flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>New Key</span>
              </button>
            </div>

            {/* Create API Key Modal */}
            {showCreateKey && (
              <div className="bg-surface-light border border-border rounded-lg p-4 space-y-4">
                <h4 className="font-medium text-text-primary">Create New API Key</h4>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Key Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 bg-surface border border-border rounded-md text-text-primary focus:ring-2 focus:ring-accent focus:border-transparent"
                    placeholder="Enter key name"
                    value={newKeyName}
                    onChange={(e) => setNewKeyName(e.target.value)}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Permissions
                  </label>
                  <div className="space-y-2">
                    {['read', 'write', 'admin'].map((permission) => (
                      <label key={permission} className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          className="rounded border-border text-accent focus:ring-accent"
                          checked={newKeyPermissions.includes(permission)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setNewKeyPermissions([...newKeyPermissions, permission])
                            } else {
                              setNewKeyPermissions(newKeyPermissions.filter(p => p !== permission))
                            }
                          }}
                        />
                        <span className="text-sm text-text-primary capitalize">{permission}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <button onClick={createAPIKey} className="btn-primary text-sm">
                    Create Key
                  </button>
                  <button 
                    onClick={() => setShowCreateKey(false)}
                    className="btn-secondary text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-3">
              {mockAPIKeys.map((apiKey) => (
                <div key={apiKey.id} className="bg-surface-light border border-border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <h4 className="font-medium text-text-primary">{apiKey.name}</h4>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        apiKey.status === 'active' 
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-gray-500/20 text-gray-400'
                      }`}>
                        {apiKey.status}
                      </span>
                    </div>
                    
                    <button 
                      onClick={() => {/* Delete API key */}}
                      className="text-text-secondary hover:text-red-400 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="flex items-center space-x-2 mb-3">
                    <code className="bg-bg px-2 py-1 rounded text-sm font-mono text-text-primary flex-1">
                      {visibleKeys.has(apiKey.id) ? apiKey.key : '••••••••••••••••'}
                    </code>
                    <button 
                      onClick={() => toggleKeyVisibility(apiKey.id)}
                      className="text-text-secondary hover:text-text-primary transition-colors"
                    >
                      {visibleKeys.has(apiKey.id) ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                    <button 
                      onClick={() => copyToClipboard(apiKey.key)}
                      className="text-text-secondary hover:text-text-primary transition-colors"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-text-secondary">
                    <span>Last used: {apiKey.lastUsed}</span>
                    <span>{apiKey.requests} requests</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </DashboardCard>

        {/* Workflow APIs */}
        <DashboardCard title="Workflow APIs">
          <div className="space-y-4">
            <p className="text-sm text-text-secondary">
              Publicly accessible workflow endpoints
            </p>
            
            <div className="space-y-3">
              {mockWorkflowAPIs.map((workflow) => (
                <div key={workflow.id} className="bg-surface-light border border-border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <h4 className="font-medium text-text-primary">{workflow.name}</h4>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        workflow.status === 'active' 
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {workflow.status}
                      </span>
                    </div>
                    
                    <button className="text-text-secondary hover:text-text-primary transition-colors">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">
                      {workflow.method}
                    </span>
                    <code className="text-sm font-mono text-text-secondary">
                      {workflow.endpoint}
                    </code>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm text-text-secondary">
                    <span>{workflow.calls} calls</span>
                    <span className="text-accent font-medium">{workflow.revenue}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="w-full btn-secondary text-sm">
              View API Documentation
            </button>
          </div>
        </DashboardCard>
      </div>
    </div>
  )
}