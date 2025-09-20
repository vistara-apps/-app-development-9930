import React from 'react'
import { 
  Activity, 
  DollarSign, 
  Users, 
  Zap, 
  TrendingUp,
  Play,
  CheckCircle,
  AlertCircle
} from 'lucide-react'
import DashboardCard from '../components/DashboardCard'

const mockData = {
  totalWorkflows: 12,
  activeExecutions: 147,
  monthlyRevenue: 2840,
  totalUsers: 89,
  recentExecutions: [
    { id: 1, workflow: 'Customer Support Bot', status: 'success', duration: '2.3s', cost: '$0.12' },
    { id: 2, workflow: 'Content Generator', status: 'success', duration: '4.1s', cost: '$0.24' },
    { id: 3, workflow: 'Data Processor', status: 'failed', duration: '1.2s', cost: '$0.06' },
    { id: 4, workflow: 'Email Classifier', status: 'success', duration: '0.8s', cost: '$0.04' },
  ],
  monthlyStats: [
    { month: 'Jan', executions: 1200, revenue: 1800 },
    { month: 'Feb', executions: 1400, revenue: 2100 },
    { month: 'Mar', executions: 1600, revenue: 2400 },
    { month: 'Apr', executions: 1800, revenue: 2700 },
    { month: 'May', executions: 2000, revenue: 3000 },
    { month: 'Jun', executions: 1900, revenue: 2840 },
  ]
}

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="animate-fade-in">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Dashboard</h1>
        <p className="text-text-secondary">Monitor your AI workflows performance and revenue.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 animate-slide-up">
        <DashboardCard
          title="Total Workflows"
          value={mockData.totalWorkflows}
          subtitle="Active workflows"
          icon={Zap}
          trend={{ type: 'up', value: '+2 this week' }}
        />
        
        <DashboardCard
          title="Monthly Executions"
          value={mockData.activeExecutions.toLocaleString()}
          subtitle="This month"
          icon={Activity}
          trend={{ type: 'up', value: '+12%' }}
        />
        
        <DashboardCard
          title="Monthly Revenue"
          value={`$${mockData.monthlyRevenue.toLocaleString()}`}
          subtitle="Current month"
          icon={DollarSign}
          trend={{ type: 'up', value: '+8.2%' }}
        />
        
        <DashboardCard
          title="Active Users"
          value={mockData.totalUsers}
          subtitle="API consumers"
          icon={Users}
          trend={{ type: 'up', value: '+5' }}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Performance Chart */}
        <DashboardCard title="Monthly Performance" className="xl:col-span-2">
          <div className="space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">Executions</span>
              <span className="text-text-secondary">Revenue</span>
            </div>
            
            <div className="space-y-3">
              {mockData.monthlyStats.map((stat, index) => (
                <div key={stat.month} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-text-primary w-12">{stat.month}</span>
                  <div className="flex-1 mx-4">
                    <div className="bg-surface-light rounded-full h-2">
                      <div 
                        className="bg-accent h-2 rounded-full transition-all duration-500"
                        style={{ width: `${(stat.executions / 2000) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="text-text-secondary">{stat.executions}</span>
                    <span className="text-accent font-medium">${stat.revenue}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </DashboardCard>

        {/* Recent Executions */}
        <DashboardCard title="Recent Executions">
          <div className="space-y-3">
            {mockData.recentExecutions.map((execution) => (
              <div key={execution.id} className="flex items-center justify-between p-3 bg-surface-light rounded-md">
                <div className="flex items-center space-x-3">
                  {execution.status === 'success' ? (
                    <CheckCircle className="w-4 h-4 text-green-400" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-red-400" />
                  )}
                  <div>
                    <div className="text-sm font-medium text-text-primary">{execution.workflow}</div>
                    <div className="text-xs text-text-secondary">{execution.duration}</div>
                  </div>
                </div>
                <div className="text-sm font-medium text-accent">{execution.cost}</div>
              </div>
            ))}
          </div>
          
          <button className="w-full mt-4 btn-secondary text-sm">
            View All Executions
          </button>
        </DashboardCard>
      </div>

      {/* Quick Actions */}
      <DashboardCard title="Quick Actions">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button className="btn-primary flex items-center justify-center space-x-2">
            <Zap className="w-4 h-4" />
            <span>New Workflow</span>
          </button>
          
          <button className="btn-secondary flex items-center justify-center space-x-2">
            <Play className="w-4 h-4" />
            <span>Test Execution</span>
          </button>
          
          <button className="btn-secondary flex items-center justify-center space-x-2">
            <TrendingUp className="w-4 h-4" />
            <span>View Analytics</span>
          </button>
        </div>
      </DashboardCard>
    </div>
  )
}