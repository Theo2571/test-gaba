import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

/**
 * Ловит ошибки рендера в дочернем дереве и показывает fallback вместо падения всего приложения.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('ErrorBoundary:', error, errorInfo)
  }

  render(): ReactNode {
    if (this.state.hasError && this.state.error) {
      if (this.props.fallback) return this.props.fallback
      return (
        <div style={{ padding: 24, textAlign: 'center' }} role="alert">
          <p style={{ margin: '0 0 12px', color: '#d70015' }}>Что-то пошло не так</p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false, error: null })}
            style={{
              padding: '8px 16px',
              cursor: 'pointer',
              border: '1px solid #0071e3',
              borderRadius: 8,
              background: '#fff',
              color: '#0071e3',
            }}
          >
            Обновить
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
