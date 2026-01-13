import '@testing-library/jest-dom'

// Mock Next.js router
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    prefetch: jest.fn(),
    back: jest.fn(),
    forward: jest.fn(),
    refresh: jest.fn(),
  }),
  useSearchParams: () => ({
    get: jest.fn(),
  }),
  usePathname: () => '/',
}))

// Mock Next.js image
jest.mock('next/image', () => ({
  __esModule: true,
  default: (props) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...props} />
  },
}))

// Mock environment variables
// Environment variables must be set in test environment
// These should be set via .env.test or test configuration
if (!process.env.NEXT_PUBLIC_API_PROTOCOL) {
  throw new Error('NEXT_PUBLIC_API_PROTOCOL must be set for tests');
}
if (!process.env.NEXT_PUBLIC_API_HOST) {
  throw new Error('NEXT_PUBLIC_API_HOST must be set for tests');
}
if (!process.env.NEXT_PUBLIC_API_PORT) {
  throw new Error('NEXT_PUBLIC_API_PORT must be set for tests');
}
if (!process.env.NEXT_PUBLIC_FRONTEND_PROTOCOL) {
  throw new Error('NEXT_PUBLIC_FRONTEND_PROTOCOL must be set for tests');
}
if (!process.env.NEXT_PUBLIC_FRONTEND_HOST) {
  throw new Error('NEXT_PUBLIC_FRONTEND_HOST must be set for tests');
}
if (!process.env.NEXT_PUBLIC_FRONTEND_PORT) {
  throw new Error('NEXT_PUBLIC_FRONTEND_PORT must be set for tests');
}

// Construct URLs from environment variables
const apiProtocol = process.env.NEXT_PUBLIC_API_PROTOCOL;
const apiHost = process.env.NEXT_PUBLIC_API_HOST;
const apiPort = process.env.NEXT_PUBLIC_API_PORT;
const frontendProtocol = process.env.NEXT_PUBLIC_FRONTEND_PROTOCOL;
const frontendHost = process.env.NEXT_PUBLIC_FRONTEND_HOST;
const frontendPort = process.env.NEXT_PUBLIC_FRONTEND_PORT;

process.env.NEXT_PUBLIC_API_URL = `${apiProtocol}://${apiHost}:${apiPort}`;
process.env.NEXT_PUBLIC_APP_URL = `${frontendProtocol}://${frontendHost}:${frontendPort}`;

// Mock fetch
global.fetch = jest.fn()

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
}
global.localStorage = localStorageMock

// Mock sessionStorage
const sessionStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
}
global.sessionStorage = sessionStorageMock

// Mock IntersectionObserver
global.IntersectionObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}))

// Mock ResizeObserver
global.ResizeObserver = jest.fn().mockImplementation(() => ({
  observe: jest.fn(),
  unobserve: jest.fn(),
  disconnect: jest.fn(),
}))

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
})

// Mock scrollTo
global.scrollTo = jest.fn()

// Mock getComputedStyle
global.getComputedStyle = jest.fn().mockImplementation(() => ({
  getPropertyValue: jest.fn(),
}))

// Suppress console warnings in tests
const originalConsoleWarn = console.warn
console.warn = (...args) => {
  if (
    typeof args[0] === 'string' &&
    args[0].includes('Warning: ReactDOM.render is no longer supported')
  ) {
    return
  }
  originalConsoleWarn(...args)
}
