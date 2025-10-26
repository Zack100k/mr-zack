'use client'

import { useState, useEffect } from 'react'
import { X, CheckCircle, AlertTriangle, Info } from 'lucide-react'

interface Toast {
  id: string
  message: string
  type: 'success' | 'error' | 'warning' | 'info'
  duration?: number
}

let toastId = 0

const toasts: Toast[] = []
const listeners: ((toasts: Toast[]) => void)[] = []

function notify(listeners: ((toasts: Toast[]) => void)[], toasts: Toast[]) {
  listeners.forEach(listener => listener([...toasts]))
}

export function toast(message: string, type: Toast['type'] = 'info', duration = 5000) {
  const id = (toastId++).toString()
  const toast: Toast = { id, message, type, duration }
  
  toasts.push(toast)
  notify(listeners, toasts)
  
  if (duration > 0) {
    setTimeout(() => {
      const index = toasts.findIndex(t => t.id === id)
      if (index > -1) {
        toasts.splice(index, 1)
        notify(listeners, toasts)
      }
    }, duration)
  }
  
  return id
}

export function dismissToast(id: string) {
  const index = toasts.findIndex(t => t.id === id)
  if (index > -1) {
    toasts.splice(index, 1)
    notify(listeners, toasts)
  }
}

export function Toaster() {
  const [toastList, setToastList] = useState<Toast[]>([])

  useEffect(() => {
    function listener(toasts: Toast[]) {
      setToastList(toasts)
    }
    
    listeners.push(listener)
    
    return () => {
      const index = listeners.indexOf(listener)
      if (index > -1) {
        listeners.splice(index, 1)
      }
    }
  }, [])

  const getIcon = (type: Toast['type']) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'error':
        return <AlertTriangle className="w-5 h-5 text-red-500" />
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />
      default:
        return <Info className="w-5 h-5 text-blue-500" />
    }
  }

  const getToastStyles = (type: Toast['type']) => {
    switch (type) {
      case 'success':
        return 'border-green-500/20 bg-green-500/10 text-green-100'
      case 'error':
        return 'border-red-500/20 bg-red-500/10 text-red-100'
      case 'warning':
        return 'border-yellow-500/20 bg-yellow-500/10 text-yellow-100'
      default:
        return 'border-blue-500/20 bg-blue-500/10 text-blue-100'
    }
  }

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm w-full">
      {toastList.map((toast, index) => (
        <div
          key={toast.id}
          className={`
            flex items-start gap-3 p-4 rounded-lg border backdrop-blur-sm
            transform transition-all duration-300 ease-out
            ${getToastStyles(toast.type)}
            animate-slide-in-right
          `}
          style={{
            animationDelay: `${index * 100}ms`,
          }}
        >
          {getIcon(toast.type)}
          <p className="flex-1 text-sm font-medium">{toast.message}</p>
          <button
            onClick={() => dismissToast(toast.id)}
            className="text-gray-400 hover:text-white transition-colors p-1 rounded-sm hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  )
}
