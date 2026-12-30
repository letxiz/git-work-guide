import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // O Next cria um AGENTS.md com instruções para ferramentas de IA. Este projeto não usa.
  agentRules: false,
  experimental: { agentUpgrade: false },
  poweredByHeader: false,
  turbopack: { root: import.meta.dirname }
}

export default nextConfig
