"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export function AlternativeConfigPanel({ pack, agent, open, onOpenChange, onSave }: any) {
  console.log("=== ALTERNATIVE CONFIG PANEL RENDERED ===")
  console.log("Props:", { pack: pack?.name, agent: agent?.name, open })

  const isPackConfig = !!pack

  if (!open) {
    console.log("Alternative panel not open, returning null")
    return null
  }

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-[9998]"
        onClick={() => onOpenChange(false)}
      />
      
      {/* Modal Content */}
      <div className="fixed top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 z-[9999]">
        <div className="bg-white rounded-lg shadow-2xl border-2 border-blue-500 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="p-6 border-b border-gray-200 bg-blue-50">
            <h2 className="text-2xl font-bold text-blue-900 mb-2">
              {isPackConfig ? `📦 ${pack?.name} Pack Configuration` : `🤖 ${agent?.name} Agent Configuration`}
            </h2>
            <p className="text-blue-700">
              Configure settings, thresholds, and parameters for {isPackConfig ? 'the agent pack' : 'this individual agent'}
            </p>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">🎯 Configuration Details</h3>
              <div className="p-4 bg-gray-50 rounded-lg border-2 border-gray-300">
                {isPackConfig ? (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Pack Name</label>
                      <p className="text-lg font-semibold text-blue-600">{pack?.name}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                      <p className="text-lg font-semibold">{pack?.status}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Global Timeout</label>
                      <p className="text-lg font-semibold">{pack?.globalTimeout}s</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Max Concurrent Agents</label>
                      <p className="text-lg font-semibold">{pack?.maxConcurrentAgents}</p>
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Agents Count</label>
                      <p className="text-lg font-semibold">{pack?.agents?.length} agents</p>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Agent Name</label>
                      <p className="text-lg font-semibold text-blue-600">{agent?.name}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                      <p className="text-lg font-semibold">{agent?.type}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                      <p className="text-lg font-semibold">{agent?.status}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Execution Threshold</label>
                      <p className="text-lg font-semibold">{agent?.executionThreshold}ms</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Success Rate Threshold</label>
                      <p className="text-lg font-semibold">{agent?.successRateThreshold}%</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Timeout</label>
                      <p className="text-lg font-semibold">{agent?.timeout}s</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Test Configuration Area */}
            <div className="mb-6 p-4 bg-yellow-50 border-2 border-yellow-300 rounded-lg">
              <h4 className="font-semibold text-yellow-800 mb-2">🧪 Test Configuration Changes</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Test Setting 1</label>
                  <input 
                    type="text" 
                    className="w-full p-2 border border-gray-300 rounded"
                    placeholder="Enter test value"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Test Setting 2</label>
                  <select className="w-full p-2 border border-gray-300 rounded">
                    <option>Option 1</option>
                    <option>Option 2</option>
                    <option>Option 3</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-gray-200 bg-gray-50">
            <div className="flex justify-end space-x-3">
              <Button 
                variant="outline" 
                onClick={() => onOpenChange(false)}
                className="px-6 py-2 border-2 border-gray-300"
              >
                ❌ Cancel
              </Button>
              <Button 
                onClick={() => {
                  console.log("💾 Saving config:", isPackConfig ? pack : agent)
                  onSave(isPackConfig ? pack : agent)
                }}
                className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold"
              >
                💾 Save Configuration
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}