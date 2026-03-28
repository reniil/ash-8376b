import { useState, useEffect } from 'react'

// Mock data for demo
const MOCK_STATS = {
  price: 0.0000001234,
  marketCap: 1234000,
  holders: 12847,
  totalBurned: 847293021,
  totalSupply: 1000000000,
}

function App() {
  const [isConnected, setIsConnected] = useState(false)
  const [walletAddress, setWalletAddress] = useState('')
  const [activeTab, setActiveTab] = useState<'buy' | 'swap' | 'stats'>('buy')
  const [ashBalance, setAshBalance] = useState('0')
  const [stats, setStats] = useState(MOCK_STATS)

  // Simulate price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        price: prev.price * (0.99 + Math.random() * 0.02),
      }))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const connectWallet = () => {
    // Demo mode - simulate wallet connection
    setIsConnected(true)
    setWalletAddress('0x1234...5678')
    setAshBalance('1,234,567.89')
  }

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(2) + 'M'
    if (num >= 1000) return (num / 1000).toFixed(2) + 'K'
    return num.toFixed(6)
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Navigation */}
      <nav className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-4xl">🔥</span>
            <span className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
              $ASH
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            <a href="#how-it-works" className="text-gray-400 hover:text-white transition-colors">How</a>
            <a href="#tokenomics" className="text-gray-400 hover:text-white transition-colors">Tokenomics</a>
            <a href="#community" className="text-gray-400 hover:text-white transition-colors">Community</a>
            
            {!isConnected ? (
              <button 
                onClick={connectWallet}
                className="px-6 py-2 bg-gradient-to-r from-orange-500 to-red-600 rounded-full font-semibold hover:opacity-90 transition-opacity"
              >
                Connect Wallet
              </button>
            ) : (
              <div className="flex items-center gap-3 px-4 py-2 bg-white/10 rounded-full">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-sm">{walletAddress}</span>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block px-4 py-2 bg-orange-500/20 rounded-full text-orange-400 text-sm font-medium mb-6">
              🔥 Now burning 5% per transaction
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              From Dust to
              <br />
              <span className="bg-gradient-to-r from-orange-400 via-red-500 to-yellow-500 bg-clip-text text-transparent">
                ASHES
              </span>
            </h1>
            
            <p className="text-xl text-gray-400 mb-8 max-w-lg">
              The burn-to-earn meme token that turns worthless crypto dust into valuable $ASH. 
              Hold, earn reflections, watch it burn.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl font-bold text-lg hover:opacity-90 transition-all hover:scale-105">
                Buy $ASH
              </button>
              <button className="px-8 py-4 bg-white/10 rounded-xl font-bold text-lg border border-white/20 hover:bg-white/20 transition-all">
                Read Docs
              </button>
            </div>
          </div>

          {/* Live Stats Card */}
          <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-3xl p-8 border border-orange-500/30">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
              <span className="text-green-400 text-sm font-medium">Live</span>
            </div>
            
            <div className="text-center mb-8">
              <p className="text-gray-400 mb-2">ASH Price</p>
              <p className="text-5xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                ${stats.price.toFixed(10)}
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-black/30 rounded-xl p-4">
                <p className="text-gray-400 text-sm">Market Cap</p>
                <p className="text-xl font-bold">${formatNumber(stats.marketCap)}</p>
              </div>
              <div className="bg-black/30 rounded-xl p-4">
                <p className="text-gray-400 text-sm">Holders</p>
                <p className="text-xl font-bold">{formatNumber(stats.holders)}</p>
              </div>
            </div>
            
            <div className="bg-black/30 rounded-xl p-4">
              <div className="flex justify-between items-center mb-2">
                <p className="text-gray-400 text-sm">Total Burned</p>
                <p className="text-red-400 font-bold">{formatNumber(stats.totalBurned)}</p>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-orange-500 to-red-500 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${(stats.totalBurned / stats.totalSupply) * 100}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">
                {(stats.totalBurned / stats.totalSupply * 100).toFixed(2)}% of supply burned
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="py-12 px-4">
        <div className="max-w-3xl mx-auto">
          {/* Tabs */}
          <div className="flex gap-2 mb-8 bg-white/5 rounded-xl p-2">
            {(['buy', 'swap', 'stats'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-3 rounded-lg font-semibold capitalize transition-all ${
                  activeTab === tab 
                    ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab === 'buy' ? '💰 Buy' : tab === 'swap' ? '🔄 Swap' : '📊 Stats'}
              </button>
            ))}
          </div>

          {/* Buy Tab */}
          {activeTab === 'buy' && (
            <div className="bg-white/5 rounded-2xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold mb-6">Buy $ASH</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="text-gray-400 text-sm mb-2 block">You Pay</label>
                  <div className="flex gap-3">
                    <input 
                      type="text" 
                      placeholder="0.0"
                      className="flex-1 bg-black/30 rounded-xl px-4 py-4 text-xl border border-white/10 focus:border-orange-500 outline-none"
                    />
                    <select className="bg-black/30 rounded-xl px-4 py-4 border border-white/10">
                      <option>ETH</option>
                      <option>USDC</option>
                    </select>
                  </div>
                </div>
                
                <div className="flex justify-center">
                  <div className="w-10 h-10 bg-orange-500/20 rounded-full flex items-center justify-center text-2xl">
                    ↓
                  </div>
                </div>
                
                <div>
                  <label className="text-gray-400 text-sm mb-2 block">You Receive</label>
                  <div className="flex gap-3">
                    <input 
                      type="text" 
                      placeholder="0.0"
                      className="flex-1 bg-black/30 rounded-xl px-4 py-4 text-xl border border-white/10 focus:border-orange-500 outline-none"
                      readOnly
                    />
                    <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-xl px-4 py-4 font-bold flex items-center gap-2">
                      <span>🔥</span> ASH
                    </div>
                  </div>
                </div>
                
                <div className="bg-black/30 rounded-xl p-4 text-sm">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-400">Rate</span>
                    <span>1 ETH = 8,100,000 $ASH</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Price Impact</span>
                    <span className="text-green-400">&lt;0.01%</span>
                  </div>
                </div>
                
                <button className="w-full py-4 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity">
                  {isConnected ? 'Buy Now' : 'Connect Wallet First'}
                </button>
              </div>
            </div>
          )}

          {/* Swap Tab */}
          {activeTab === 'swap' && (
            <div className="bg-white/5 rounded-2xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold mb-6">🔥 Dust Swap</h3>
              <p className="text-gray-400 mb-6">
                Turn your worthless tokens into $ASH. We'll verify the dust value before swapping.
              </p>
              
              <div className="space-y-4">
                <div>
                  <label className="text-gray-400 text-sm mb-2 block">Your Dust Token</label>
                  <div className="flex gap-3">
                    <input 
                      type="text" 
                      placeholder="Token address or name"
                      className="flex-1 bg-black/30 rounded-xl px-4 py-4 text-xl border border-white/10 focus:border-orange-500 outline-none"
                    />
                    <input 
                      type="text" 
                      placeholder="0"
                      className="w-32 bg-black/30 rounded-xl px-4 py-4 text-xl border border-white/10 focus:border-orange-500 outline-none text-right"
                    />
                  </div>
                </div>
                
                <div className="flex justify-center">
                  <div className="w-10 h-10 bg-orange-500/20 rounded-full flex items-center justify-center text-2xl">
                    ↓
                  </div>
                </div>
                
                <div>
                  <label className="text-gray-400 text-sm mb-2 block">You Receive</label>
                  <div className="flex gap-3">
                    <input 
                      type="text" 
                      placeholder="Calculating..."
                      className="flex-1 bg-black/30 rounded-xl px-4 py-4 text-xl border border-white/10 bg-green-500/10"
                      readOnly
                    />
                    <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-xl px-4 py-4 font-bold flex items-center gap-2">
                      <span>🔥</span> ASH
                    </div>
                  </div>
                </div>
                
                <div className="bg-orange-500/20 rounded-xl p-4 text-sm border border-orange-500/30">
                  <p className="text-orange-400">
                    💡 The swap rate is determined by our oracle based on current dust token value. 
                    Tokens worth &lt;$0.01 qualify for dust swap.
                  </p>
                </div>
                
                <button className="w-full py-4 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity">
                  {isConnected ? 'Swap Dust for ASH' : 'Connect Wallet First'}
                </button>
              </div>
            </div>
          )}

          {/* Stats Tab */}
          {activeTab === 'stats' && (
            <div className="bg-white/5 rounded-2xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold mb-6">📊 Live Statistics</h3>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-black/30 rounded-xl p-4">
                  <p className="text-gray-400 text-sm">24h Volume</p>
                  <p className="text-2xl font-bold text-green-400">$2.4M</p>
                </div>
                <div className="bg-black/30 rounded-xl p-4">
                  <p className="text-gray-400 text-sm">24h Burns</p>
                  <p className="text-2xl font-bold text-red-400">1.2M ASH</p>
                </div>
                <div className="bg-black/30 rounded-xl p-4">
                  <p className="text-gray-400 text-sm">24h Transactions</p>
                  <p className="text-2xl font-bold">8,421</p>
                </div>
                <div className="bg-black/30 rounded-xl p-4">
                  <p className="text-gray-400 text-sm">Avg Burn/Trade</p>
                  <p className="text-2xl font-bold text-red-400">~150 ASH</p>
                </div>
              </div>
              
              {isConnected && (
                <div className="bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-xl p-6 border border-orange-500/30">
                  <h4 className="font-bold mb-4">Your Holdings</h4>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-gray-400 text-sm">ASH Balance</p>
                      <p className="text-3xl font-bold">{ashBalance}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gray-400 text-sm">Value</p>
                      <p className="text-3xl font-bold text-green-400">$0.15</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            How It <span className="text-orange-500">Works</span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/5 rounded-2xl p-8 border border-white/10 text-center hover:border-orange-500/50 transition-colors group">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center text-4xl group-hover:scale-110 transition-transform">
                1️⃣
              </div>
              <h3 className="text-2xl font-bold mb-4">Gather Dust</h3>
              <p className="text-gray-400">
                Collect worthless tokens from airdrops, forgotten ICOs, and meme coins. 
                If it's worth less than a penny, it's dust.
              </p>
            </div>
            
            <div className="bg-white/5 rounded-2xl p-8 border border-white/10 text-center hover:border-orange-500/50 transition-colors group">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center text-4xl group-hover:scale-110 transition-transform">
                2️⃣
              </div>
              <h3 className="text-2xl font-bold mb-4">Swap for $ASH</h3>
              <p className="text-gray-400">
                Use Dust Swap to exchange worthless tokens for $ASH. 
                Our oracle verifies token value before accepting.
              </p>
            </div>
            
            <div className="bg-white/5 rounded-2xl p-8 border border-white/10 text-center hover:border-orange-500/50 transition-colors group">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center text-4xl group-hover:scale-110 transition-transform">
                3️⃣
              </div>
              <h3 className="text-2xl font-bold mb-4">Hold & Earn</h3>
              <p className="text-gray-400">
                Earn 2% reflection on every trade. Watch the 5% burn tax reduce supply. 
                More burns = higher floor.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tokenomics */}
      <section id="tokenomics" className="py-20 px-4 bg-gradient-to-b from-orange-500/5 to-transparent">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            Token<span className="text-orange-500">omics</span>
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex justify-between items-center p-6 bg-white/5 rounded-xl border border-white/10">
                <div>
                  <p className="text-gray-400">Token Name</p>
                  <p className="text-2xl font-bold">ASH</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-400">Symbol</p>
                  <p className="text-2xl font-bold">$ASH</p>
                </div>
              </div>
              
              <div className="flex justify-between items-center p-6 bg-white/5 rounded-xl border border-white/10">
                <div>
                  <p className="text-gray-400">Total Supply</p>
                  <p className="text-2xl font-bold">1,000,000,000</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-400">Chain</p>
                  <p className="text-2xl font-bold">Base</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 rounded-2xl p-8 border border-orange-500/30">
              <h3 className="text-2xl font-bold mb-6 text-center">8% Tax Distribution</h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-full bg-gray-700 rounded-full h-8">
                    <div className="bg-gradient-to-r from-red-500 to-orange-500 h-8 rounded-full flex items-center justify-center text-sm font-bold" style={{ width: '62.5%' }}>
                      5%
                    </div>
                  </div>
                  <span className="text-red-400 font-bold w-16">🔥 Burn</span>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-full bg-gray-700 rounded-full h-8">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-8 rounded-full flex items-center justify-center text-sm font-bold" style={{ width: '25%' }}>
                      2%
                    </div>
                  </div>
                  <span className="text-green-400 font-bold w-16">💰 Rewards</span>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-full bg-gray-700 rounded-full h-8">
                    <div className="bg-gradient-to-r from-blue-500 to-cyan-500 h-8 rounded-full flex items-center justify-center text-sm font-bold" style={{ width: '12.5%' }}>
                      1%
                    </div>
                  </div>
                  <span className="text-blue-400 font-bold w-16">📣 Marketing</span>
                </div>
              </div>
              
              <p className="text-center text-gray-400 mt-6 text-sm">
                Every transaction burns 5%, rewards holders with 2%, funds marketing with 1%
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Community */}
      <section id="community" className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Join the <span className="text-orange-500">ASH</span> Community
          </h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Be part of the burn revolution. Follow us for updates, memes, and burn alerts 🔥
          </p>
          
          <div className="flex flex-wrap justify-center gap-6">
            <a href="#" className="flex items-center gap-3 px-8 py-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
              <span className="text-2xl">𝕏</span>
              <span className="font-bold">Twitter</span>
            </a>
            <a href="#" className="flex items-center gap-3 px-8 py-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
              <span className="text-2xl">💬</span>
              <span className="font-bold">Telegram</span>
            </a>
            <a href="#" className="flex items-center gap-3 px-8 py-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
              <span className="text-2xl">📊</span>
              <span className="font-bold">DexScreener</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center text-gray-500">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="text-4xl">🔥</span>
            <span className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
              $ASH
            </span>
          </div>
          <p className="text-gray-500">
            From Dust to ASHES • Built on Base Chain
          </p>
          <p className="mt-4 text-sm text-gray-600">
            ⚠️ DYOR. Not financial advice. Token may go to zero. Past performance ≠ future results.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
