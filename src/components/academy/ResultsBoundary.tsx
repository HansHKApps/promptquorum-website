'use client'

// A rendering error on the results screen shows a message and a way back, never a blank window.

import { Component, type ReactNode } from 'react'

export class ResultsBoundary extends Component<{ message: string; backLabel: string; onBack: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(err: Error) {
    console.error('[academy] results screen failed', err.message)
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div role="alert" className="space-y-3 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-amber-950">
        <p>{this.props.message}</p>
        <button type="button" onClick={this.props.onBack} className="rounded-xl bg-purple-600 px-5 py-2.5 font-semibold text-white hover:bg-purple-700">
          {this.props.backLabel}
        </button>
      </div>
    )
  }
}
