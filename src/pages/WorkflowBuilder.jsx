import React, { useState } from 'react'
import { Save, Eye, Share2, Settings } from 'lucide-react'
import NodeEditor from '../components/NodeEditor'

export default function WorkflowBuilder() {
  const [currentWorkflow, setCurrentWorkflow] = useState({
    id: 'workflow-1',
    name: 'My New Workflow',
    description: 'Description of the workflow',
    nodes: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  })

  const [workflows] = useState([
    { id: '1', name: 'Customer Support Bot', nodes: 5, status: 'active' },
    { id: '2', name: 'Content Generator', nodes: 3, status: 'draft' },
    { id: '3', name: 'Data Processor', nodes: 7, status: 'active' },
  ])

  const saveWorkflow = () => {
    // In a real app, this would save to a backend
    console.log('Saving workflow:', currentWorkflow)
    alert('Workflow saved successfully!')
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">Workflow Builder</h1>
          <p className="text-text-secondary">Create and manage your AI workflows visually.</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <button className="btn-secondary flex items-center space-x-2">
            <Eye className="w-4 h-4" />
            <span>Preview</span>
          </button>
          
          <button className="btn-secondary flex items-center space-x-2">
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </button>
          
          <button 
            onClick={saveWorkflow}
            className="btn-primary flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>Save</span>
          </button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Workflow List */}
        <div className="lg:col-span-1">
          <div className="card p-4 h-fit">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-text-primary">My Workflows</h3>
              <button className="text-accent hover:text-accent/80 text-sm">
                + New
              </button>
            </div>
            
            <div className="space-y-2">
              {workflows.map((workflow) => (
                <div
                  key={workflow.id}
                  className={`p-3 rounded-md cursor-pointer transition-colors ${
                    workflow.id === '1' 
                      ? 'bg-accent/20 border border-accent/30' 
                      : 'hover:bg-surface-light'
                  }`}
                  onClick={() => {
                    // In a real app, load the selected workflow
                    console.log('Loading workflow:', workflow.id)
                  }}
                >
                  <div className="font-medium text-text-primary text-sm mb-1">
                    {workflow.name}
                  </div>
                  <div className="flex items-center justify-between text-xs text-text-secondary">
                    <span>{workflow.nodes} nodes</span>
                    <span className={`px-2 py-1 rounded ${
                      workflow.status === 'active' 
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {workflow.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Editor */}
        <div className="lg:col-span-3">
          <div className="card p-4 h-[600px]">
            <div className="flex items-center justify-between mb-4">
              <div>
                <input
                  type="text"
                  className="text-lg font-semibold bg-transparent border-0 text-text-primary focus:outline-none focus:ring-0 p-0"
                  value={currentWorkflow.name}
                  onChange={(e) => setCurrentWorkflow({
                    ...currentWorkflow,
                    name: e.target.value
                  })}
                />
                <p className="text-sm text-text-secondary mt-1">
                  Last modified: {new Date(currentWorkflow.updatedAt).toLocaleDateString()}
                </p>
              </div>
              
              <button className="text-text-secondary hover:text-text-primary">
                <Settings className="w-5 h-5" />
              </button>
            </div>
            
            <div className="h-full">
              <NodeEditor 
                workflow={currentWorkflow}
                onWorkflowChange={setCurrentWorkflow}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}