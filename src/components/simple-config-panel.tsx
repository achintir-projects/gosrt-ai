"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

interface SimpleConfigPanelProps {
  pack: any
  agent: any
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (config: any) => void
}

export function SimpleConfigPanel({ pack, agent, open, onOpenChange, onSave }: SimpleConfigPanelProps) {
  console.log("=== SIMPLE CONFIG PANEL RENDERED ===")
  console.log("Props:", { pack: pack?.name, agent: agent?.name, open })

  const isPackConfig = !!pack

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl z-[9999]">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            {isPackConfig ? `${pack?.name} Pack Configuration` : `${agent?.name} Agent Configuration`}
          </DialogTitle>
          <DialogDescription className="text-base">
            Simple configuration panel for testing - This should be visible!
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="p-6 border-2 border-blue-500 rounded-lg bg-blue-50">
            <h3 className="font-bold text-lg mb-4 text-blue-800">🎯 CONFIGURATION DETAILS</h3>
            {isPackConfig ? (
              <div className="space-y-2">
                <p><strong className="text-blue-700">Pack Name:</strong> {pack?.name}</p>
                <p><strong className="text-blue-700">Status:</strong> {pack?.status}</p>
                <p><strong className="text-blue-700">Global Timeout:</strong> {pack?.globalTimeout}s</p>
                <p><strong className="text-blue-700">Max Concurrent Agents:</strong> {pack?.maxConcurrentAgents}</p>
                <p><strong className="text-blue-700">Agents Count:</strong> {pack?.agents?.length}</p>
              </div>
            ) : (
              <div className="space-y-2">
                <p><strong className="text-blue-700">Agent Name:</strong> {agent?.name}</p>
                <p><strong className="text-blue-700">Type:</strong> {agent?.type}</p>
                <p><strong className="text-blue-700">Status:</strong> {agent?.status}</p>
                <p><strong className="text-blue-700">Execution Threshold:</strong> {agent?.executionThreshold}ms</p>
                <p><strong className="text-blue-700">Success Rate Threshold:</strong> {agent?.successRateThreshold}%</p>
              </div>
            )}
          </div>
          
          <div className="flex justify-end space-x-3 pt-4 border-t">
            <Button 
              variant="outline" 
              onClick={() => onOpenChange(false)}
              className="px-6 py-2"
            >
              Cancel
            </Button>
            <Button 
              onClick={() => {
                console.log("Saving config:", isPackConfig ? pack : agent)
                onSave(isPackConfig ? pack : agent)
              }}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700"
            >
              💾 Save Configuration
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}