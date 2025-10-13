"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

export function SimpleDialogTest() {
  const [open, setOpen] = useState(false)

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Simple Dialog Test</h2>
      <Button onClick={() => setOpen(true)}>
        Open Simple Dialog
      </Button>
      
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Simple Test Dialog</DialogTitle>
            <DialogDescription>
              This is a simple test to see if Dialog components work.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4">
            <p>If you can see this, the Dialog is working!</p>
            <Button onClick={() => setOpen(false)} className="mt-4">
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}