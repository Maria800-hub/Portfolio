import { Component } from 'react'

/** Catches render errors in its subtree and shows `fallback` instead of a blank page. */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    if (import.meta.env.DEV) console.warn('[ErrorBoundary]', error)
  }

  render() {
    return this.state.hasError ? this.props.fallback ?? null : this.props.children
  }
}
