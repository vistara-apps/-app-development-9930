import React, { useState, useCallback } from 'react'
import { 
  Brain, 
  Database, 
  MessageSquare, 
  Code, 
  Filter,
  Plus,
  Trash2,
  Play,
  Settings
} from 'lucide-react'

const nodeTypes = {
  input: { 
    icon: MessageSquare, 
    label: 'Text Input', 
    color: 'bg-blue-500',
    description: 'Accept text input from users'
  },
  ai: { 
    icon: Brain, 
    label: 'AI Model', 
    color: 'bg-purple-500',
    description: 'Process with AI/ML models'
  },
  data: { 
    icon: Database, 
    label: 'Data Source', 
    color: 'bg-green-500',
    description: 'Connect to databases or APIs'
  },
  filter: { 
    icon: Filter, 
    label: 'Filter', 
    color: 'bg-orange-500',
    description: 'Apply filters or conditions'
  },
  code: { 
    icon: Code, 
    label: 'Custom Code', 
    color: 'bg-red-500',
    description: 'Execute custom logic'
  }
}

export default function NodeEditor({ workflow, onWorkflowChange }) {
  const [selectedNode, setSelectedNode] = useState(null)
  const [showNodePalette, setShowNodePalette] = useState(false)

  const addNode = useCallback((type) => {
    const newNode = {
      id: `node-${Date.now()}`,
      type,
      x: Math.random() * 400 + 100,
      y: Math.random() * 300 + 100,
      config: {},
      connections: []
    }
    
    onWorkflowChange({
      ...workflow,
      nodes: [...(workflow.nodes || []), newNode]
    })
    setShowNodePalette(false)
  }, [workflow, onWorkflowChange])

  const deleteNode = useCallback((nodeId) => {
    onWorkflowChange({
      ...workflow,
      nodes: workflow.nodes?.filter(node => node.id !== nodeId) || []
    })
    setSelectedNode(null)
  }, [workflow, onWorkflowChange])

  const updateNodeConfig = useCallback((nodeId, config) => {
    onWorkflowChange({
      ...workflow,
      nodes: workflow.nodes?.map(node => 
        node.id === nodeId ? { ...node, config } : node
      ) || []
    })
  }, [workflow, onWorkflowChange])

  return (
    <div className="flex h-full">
      {/* Canvas */}
      <div className="flex-1 relative bg-surface-light rounded-lg border border-border overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        
        {/* Canvas Header */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
          <div className="flex items-center space-x-3">
            <h3 className="text-lg font-semibold text-text-primary">Workflow Canvas</h3>
            <span className="text-sm text-text-secondary">
              {workflow.nodes?.length || 0} nodes
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setShowNodePalette(!showNodePalette)}
              className="btn-primary flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add Node</span>
            </button>
            
            <button className="btn-secondary flex items-center space-x-2">
              <Play className="w-4 h-4" />
              <span>Test Run</span>
            </button>
          </div>
        </div>

        {/* Node Palette */}
        {showNodePalette && (
          <div className="absolute top-20 right-4 z-20 bg-surface border border-border rounded-lg p-4 shadow-lg">
            <h4 className="text-sm font-medium text-text-primary mb-3">Add Node</h4>
            <div className="space-y-2">
              {Object.entries(nodeTypes).map(([type, config]) => {
                const Icon = config.icon
                return (
                  <button
                    key={type}
                    onClick={() => addNode(type)}
                    className="w-full flex items-center space-x-3 p-3 text-left hover:bg-surface-light rounded-md transition-colors"
                  >
                    <div className={`w-8 h-8 ${config.color} rounded-md flex items-center justify-center`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-text-primary">{config.label}</div>
                      <div className="text-xs text-text-secondary">{config.description}</div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* Nodes */}
        <div className="absolute inset-0 pt-20">
          {workflow.nodes?.map((node) => {
            const nodeConfig = nodeTypes[node.type]
            const Icon = nodeConfig?.icon
            const isSelected = selectedNode?.id === node.id
            
            return (
              <div
                key={node.id}
                className={`absolute cursor-pointer transition-all ${
                  isSelected ? 'ring-2 ring-accent' : ''
                }`}
                style={{ left: node.x, top: node.y }}
                onClick={() => setSelectedNode(node)}
              >
                <div className="bg-surface border border-border rounded-lg p-4 shadow-lg hover:shadow-xl transition-shadow min-w-48">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      {Icon && (
                        <div className={`w-6 h-6 ${nodeConfig.color} rounded flex items-center justify-center`}>
                          <Icon className="w-3 h-3 text-white" />
                        </div>
                      )}
                      <span className="text-sm font-medium text-text-primary">
                        {nodeConfig?.label || node.type}
                      </span>
                    </div>
                    
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        deleteNode(node.id)
                      }}
                      className="text-text-secondary hover:text-red-400 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="text-xs text-text-secondary">
                    {nodeConfig?.description || 'Custom node'}
                  </div>
                  
                  {/* Connection points */}
                  <div className="flex justify-between mt-3">
                    <div className="w-2 h-2 bg-text-secondary rounded-full"></div>
                    <div className="w-2 h-2 bg-text-secondary rounded-full"></div>
                  </div>
                </div>
              </div>
            )
          })}
          
          {/* Empty state */}
          {(!workflow.nodes || workflow.nodes.length === 0) && (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <Brain className="w-16 h-16 text-text-secondary mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-medium text-text-primary mb-2">Start Building Your Workflow</h3>
                <p className="text-text-secondary mb-4">Add nodes to create your AI workflow</p>
                <button 
                  onClick={() => setShowNodePalette(true)}
                  className="btn-primary"
                >
                  Add Your First Node
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Node Configuration Panel */}
      {selectedNode && (
        <div className="w-80 bg-surface border-l border-border p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text-primary">Node Settings</h3>
            <Settings className="w-5 h-5 text-text-secondary" />
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Node Name
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 bg-surface-light border border-border rounded-md text-text-primary focus:ring-2 focus:ring-accent focus:border-transparent"
                placeholder="Enter node name"
                defaultValue={selectedNode.config.name || ''}
                onChange={(e) => updateNodeConfig(selectedNode.id, {
                  ...selectedNode.config,
                  name: e.target.value
                })}
              />
            </div>
            
            {selectedNode.type === 'ai' && (
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  AI Model
                </label>
                <select className="w-full px-3 py-2 bg-surface-light border border-border rounded-md text-text-primary focus:ring-2 focus:ring-accent focus:border-transparent">
                  <option>GPT-4</option>
                  <option>GPT-3.5-turbo</option>
                  <option>Claude</option>
                  <option>Llama 2</option>
                </select>
              </div>
            )}
            
            {selectedNode.type === 'input' && (
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Input Type
                </label>
                <select className="w-full px-3 py-2 bg-surface-light border border-border rounded-md text-text-primary focus:ring-2 focus:ring-accent focus:border-transparent">
                  <option>Text</option>
                  <option>File Upload</option>
                  <option>URL</option>
                  <option>JSON</option>
                </select>
              </div>
            )}
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Description
              </label>
              <textarea
                className="w-full px-3 py-2 bg-surface-light border border-border rounded-md text-text-primary focus:ring-2 focus:ring-accent focus:border-transparent"
                rows={3}
                placeholder="Describe what this node does..."
                defaultValue={selectedNode.config.description || ''}
                onChange={(e) => updateNodeConfig(selectedNode.id, {
                  ...selectedNode.config,
                  description: e.target.value
                })}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}