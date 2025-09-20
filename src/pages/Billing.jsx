import React, { useState } from 'react'
import { 
  CreditCard, 
  Download, 
  Calendar,
  TrendingUp,
  DollarSign,
  Users,
  Activity
} from 'lucide-react'
import DashboardCard from '../components/DashboardCard'

const mockInvoices = [
  {
    id: 'INV-001',
    date: '2024-01-15',
    amount: '$284.50',
    status: 'paid',
    description: 'Monthly usage - January 2024'
  },
  {
    id: 'INV-002', 
    date: '2024-01-01',
    amount: '$189.20',
    status: 'paid',
    description: 'Monthly usage - December 2023'
  },
  {
    id: 'INV-003',
    date: '2023-12-01',
    amount: '$156.80',
    status: 'paid', 
    description: 'Monthly usage - November 2023'
  }
]

const mockUsageData = [
  { workflow: 'Customer Support Bot', executions: 1247, cost: '$124.70', percentage: 45 },
  { workflow: 'Content Generator', executions: 892, cost: '$89.20', percentage: 32 },
  { workflow: 'Data Processor', executions: 356, cost: '$35.60', percentage: 13 },
  { workflow: 'Email Classifier', executions: 284, cost: '$28.40', percentage: 10 }
]

const mockPricingPlans = [
  {
    name: 'Starter',
    price: '$29',
    period: 'month',
    executions: '1,000',
    features: ['Basic workflow builder', 'API access', 'Email support'],
    current: false
  },
  {
    name: 'Professional',
    price: '$99', 
    period: 'month',
    executions: '5,000',
    features: ['Advanced workflow builder', 'Priority API access', 'Advanced analytics', 'Phone support'],
    current: true
  },
  {
    name: 'Enterprise',
    price: '$299',
    period: 'month', 
    executions: '25,000',
    features: ['Full platform access', 'Dedicated support', 'Custom integrations', 'SLA guarantee'],
    current: false
  }
]

export default function Billing() {
  const [activeTab, setActiveTab] = useState('usage')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="animate-fade-in">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Billing & Usage</h1>
        <p className="text-text-secondary">Monitor your usage and manage billing information.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 animate-slide-up">
        <DashboardCard
          title="Current Month"
          value="$284.50"
          subtitle="Total usage cost"
          icon={DollarSign}
          trend={{ type: 'up', value: '+18%' }}
        />
        
        <DashboardCard
          title="Executions"
          value="2,779"
          subtitle="This month"
          icon={Activity}
          trend={{ type: 'up', value: '+24%' }}
        />
        
        <DashboardCard
          title="Avg Cost/Execution"
          value="$0.102"
          subtitle="Current rate"
          icon={TrendingUp}
          trend={{ type: 'down', value: '-5%' }}
        />
        
        <DashboardCard
          title="Next Billing"
          value="Feb 15"
          subtitle="Auto-renewal"
          icon={Calendar}
        />
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-border">
        <nav className="flex space-x-8">
          {[
            { id: 'usage', label: 'Usage Details' },
            { id: 'invoices', label: 'Invoices' }, 
            { id: 'plans', label: 'Plans & Pricing' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? 'border-accent text-accent'
                  : 'border-transparent text-text-secondary hover:text-text-primary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'usage' && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Usage Breakdown */}
          <DashboardCard title="Usage Breakdown" className="xl:col-span-2">
            <div className="space-y-4">
              <div className="flex justify-between text-sm text-text-secondary mb-4">
                <span>Workflow</span>
                <span>Cost</span>
              </div>
              
              {mockUsageData.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-text-primary">{item.workflow}</span>
                    <span className="text-sm font-medium text-accent">{item.cost}</span>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="flex-1 bg-surface-light rounded-full h-2">
                      <div 
                        className="bg-accent h-2 rounded-full transition-all duration-500"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                    <span className="text-xs text-text-secondary w-12 text-right">
                      {item.executions}
                    </span>
                  </div>
                </div>
              ))}
              
              <div className="pt-4 border-t border-border">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-text-primary">Total</span>
                  <span className="font-semibold text-accent">$284.50</span>
                </div>
              </div>
            </div>
          </DashboardCard>

          {/* Usage Trends */}
          <DashboardCard title="Monthly Trends">
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-1">+18%</div>
                <div className="text-sm text-text-secondary">vs last month</div>
              </div>
              
              <div className="space-y-3">
                {[
                  { month: 'Jan 2024', amount: '$284.50', growth: '+18%' },
                  { month: 'Dec 2023', amount: '$240.20', growth: '+12%' },
                  { month: 'Nov 2023', amount: '$214.80', growth: '+8%' },
                  { month: 'Oct 2023', amount: '$198.40', growth: '+5%' }
                ].map((month, index) => (
                  <div key={index} className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">{month.month}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-text-primary">{month.amount}</span>
                      <span className="text-green-400 text-xs">{month.growth}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </DashboardCard>
        </div>
      )}

      {activeTab === 'invoices' && (
        <DashboardCard title="Invoice History">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-text-secondary">
                Download and view your billing history
              </p>
              <button className="btn-secondary text-sm flex items-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Export All</span>
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 text-sm font-medium text-text-secondary">Invoice</th>
                    <th className="text-left py-3 text-sm font-medium text-text-secondary">Date</th>
                    <th className="text-left py-3 text-sm font-medium text-text-secondary">Amount</th>
                    <th className="text-left py-3 text-sm font-medium text-text-secondary">Status</th>
                    <th className="text-left py-3 text-sm font-medium text-text-secondary">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mockInvoices.map((invoice) => (
                    <tr key={invoice.id} className="border-b border-border/50">
                      <td className="py-4">
                        <div>
                          <div className="font-medium text-text-primary text-sm">{invoice.id}</div>
                          <div className="text-xs text-text-secondary">{invoice.description}</div>
                        </div>
                      </td>
                      <td className="py-4 text-sm text-text-secondary">
                        {new Date(invoice.date).toLocaleDateString()}
                      </td>
                      <td className="py-4 text-sm font-medium text-text-primary">{invoice.amount}</td>
                      <td className="py-4">
                        <span className="text-xs px-2 py-1 bg-green-500/20 text-green-400 rounded-full">
                          {invoice.status}
                        </span>
                      </td>
                      <td className="py-4">
                        <button className="text-accent hover:text-accent/80 text-sm flex items-center space-x-1">
                          <Download className="w-4 h-4" />
                          <span>Download</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </DashboardCard>
      )}

      {activeTab === 'plans' && (
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-text-primary mb-2">Choose Your Plan</h2>
            <p className="text-text-secondary">Scale your AI workflows with the right plan for your needs</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockPricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`card p-6 relative ${
                  plan.current ? 'ring-2 ring-accent' : ''
                }`}
              >
                {plan.current && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-accent text-white text-xs px-3 py-1 rounded-full">
                      Current Plan
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-text-primary mb-2">{plan.name}</h3>
                  <div className="flex items-baseline justify-center">
                    <span className="text-3xl font-bold text-text-primary">{plan.price}</span>
                    <span className="text-text-secondary ml-1">/{plan.period}</span>
                  </div>
                  <p className="text-sm text-text-secondary mt-2">
                    Up to {plan.executions} executions
                  </p>
                </div>
                
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-text-secondary">
                      <div className="w-2 h-2 bg-accent rounded-full mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <button
                  className={`w-full py-3 px-4 rounded-md font-medium text-sm transition-colors ${
                    plan.current
                      ? 'bg-surface-light text-text-secondary cursor-not-allowed'
                      : 'btn-primary'
                  }`}
                  disabled={plan.current}
                >
                  {plan.current ? 'Current Plan' : 'Upgrade'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}