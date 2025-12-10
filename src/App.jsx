import { useState, useEffect, useRef } from 'react'
import './App.css'
import ResultView from './components/ResultView'

function App() {
  const [inputSize, setInputSize] = useState(6)
  const [kernelSize, setKernelSize] = useState(3)
  const [stride, setStride] = useState(1)
  const [padding, setPadding] = useState(0)

  const [hoveredOutput, setHoveredOutput] = useState(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const animationRef = useRef(null)

  // Calculate Output Size
  // Formula: ((W - K + 2P) / S) + 1
  const outputSize = Math.floor((inputSize - kernelSize + 2 * padding) / stride) + 1

  // Generate grids
  const paddedSize = inputSize + 2 * padding

  // Handlers
  const handleOutputHover = (row, col) => {
    if (isAnimating) return
    setHoveredOutput({ row, col })
  }

  const handleOutputLeave = () => {
    if (isAnimating) return
    setHoveredOutput(null)
  }

  const toggleAnimation = () => {
    if (isAnimating) {
      setIsAnimating(false)
      clearInterval(animationRef.current)
      setHoveredOutput(null)
    } else {
      setIsAnimating(true)
      let currentRow = 0
      let currentCol = 0

      // Initial set
      setHoveredOutput({ row: 0, col: 0 })

      animationRef.current = setInterval(() => {
        currentCol++
        if (currentCol >= outputSize) {
          currentCol = 0
          currentRow++
        }

        if (currentRow >= outputSize) {
          // Reset or stop
          currentRow = 0
          currentCol = 0
        }

        setHoveredOutput({ row: currentRow, col: currentCol })
      }, 500) // 500ms per step
    }
  }

  useEffect(() => {
    return () => clearInterval(animationRef.current)
  }, [])

  // Stop animation if params change
  useEffect(() => {
    if (isAnimating) {
      toggleAnimation()
    }
  }, [inputSize, kernelSize, stride, padding])

  // Helper to check if a padded input cell is within the current kernel window
  const isInKernel = (r, c) => {
    if (!hoveredOutput) return false

    // Top-left of the kernel in the PADDED grid coordinates
    const startRow = hoveredOutput.row * stride
    const startCol = hoveredOutput.col * stride

    return (
      r >= startRow &&
      r < startRow + kernelSize &&
      c >= startCol &&
      c < startCol + kernelSize
    )
  }

  // Determine if a cell in the padded grid is actual input or padding
  const isPaddingCell = (r, c) => {
    return (
      r < padding ||
      r >= padding + inputSize ||
      c < padding ||
      c >= padding + inputSize
    )
  }


  if (showResults) {
    return (
      <ResultView
        inputSize={inputSize}
        kernelSize={kernelSize}
        stride={stride}
        padding={padding}
        onBack={() => setShowResults(false)}
      />
    )
  }

  return (
    <div className="app-container">
      <h1>Stride Experiment Tool</h1>

      <div className="card">
        <div className="controls-container">
          <div className="control-group">
            <label>Input Size (N): {inputSize}</label>
            <input
              type="range" min="3" max="10"
              value={inputSize}
              onChange={(e) => setInputSize(Number(e.target.value))}
            />
          </div>

          <div className="control-group">
            <label>Kernel Size (K): {kernelSize}</label>
            <input
              type="range" min="1" max={Math.min(5, inputSize)}
              value={kernelSize}
              onChange={(e) => setKernelSize(Number(e.target.value))}
            />
          </div>

          <div className="control-group">
            <label>Stride (S): {stride}</label>
            <input
              type="range" min="1" max={Math.min(3, kernelSize)}
              value={stride}
              onChange={(e) => setStride(Number(e.target.value))}
            />
          </div>

          <div className="control-group">
            <label>Padding (P): {padding}</label>
            <input
              type="range" min="0" max="3"
              value={padding}
              onChange={(e) => setPadding(Number(e.target.value))}
            />
          </div>

          <div className="control-group" style={{ justifyContent: 'flex-end', gap: '10px' }}>
            <button onClick={() => setShowResults(true)} className="secondary-btn">
              View Analysis
            </button>
            <button onClick={toggleAnimation}>
              {isAnimating ? 'Stop Animation' : 'Visualize Scan'}
            </button>
          </div>
        </div>
      </div>

      <div className="formula-display">
        <h3>Output Size Formula</h3>
        <p>
          Size = <span className="math">⌊(Input - Kernel + 2*Padding) / Stride⌋ + 1</span>
        </p>
        <p>
          Calculation: <span className="math">⌊({inputSize} - {kernelSize} + 2*{padding}) / {stride}⌋ + 1</span> = <span className="highlight" style={{ fontSize: '1.2em' }}>{outputSize}</span>
        </p>
        <div>
          Output Grid: <span>{outputSize} x {outputSize}</span>
        </div>
      </div>

      <div className="visualization-container">

        {/* Input Grid */}
        <div className="grid-wrapper">
          <div className="grid-title">Input + Padding</div>
          <div className="grid-subtitle">
            Grid Size: {paddedSize}x{paddedSize} <br />
            (Original: {inputSize}x{inputSize})
          </div>

          <div
            className="grid"
            style={{
              gridTemplateColumns: `repeat(${paddedSize}, 40px)`
            }}
          >
            {Array.from({ length: paddedSize * paddedSize }).map((_, idx) => {
              const r = Math.floor(idx / paddedSize)
              const c = idx % paddedSize

              const isPad = isPaddingCell(r, c)
              const isActive = isInKernel(r, c)

              return (
                <div
                  key={idx}
                  className={`
                    cell 
                    ${isPad ? 'padding' : 'input'} 
                    ${isActive ? 'active-kernel' : ''}
                  `}
                >
                  {isPad ? '0' : 'I'}
                </div>
              )
            })}
          </div>
        </div>

        {/* Arrow */}
        <div style={{ alignSelf: 'center', fontSize: '2rem', color: '#64748b' }}>
          ➔
        </div>

        {/* Output Grid */}
        <div className="grid-wrapper">
          <div className="grid-title">Output Feature Map</div>
          <div className="grid-subtitle">Size: {outputSize}x{outputSize}</div>

          {outputSize > 0 ? (
            <div
              className="grid"
              style={{
                gridTemplateColumns: `repeat(${outputSize}, 40px)`
              }}
            >
              {Array.from({ length: outputSize * outputSize }).map((_, idx) => {
                const r = Math.floor(idx / outputSize)
                const c = idx % outputSize

                const isHovered = hoveredOutput && hoveredOutput.row === r && hoveredOutput.col === c

                return (
                  <div
                    key={idx}
                    className={`cell output ${isHovered ? 'active' : ''}`}
                    onMouseEnter={() => handleOutputHover(r, c)}
                    onMouseLeave={handleOutputLeave}
                  >
                    O
                  </div>
                )
              })}
            </div>
          ) : (
            <div style={{ color: '#ef4444', marginTop: '1rem' }}>
              Invalid Configuration: Stride is too large for Input!
            </div>
          )}
        </div>

      </div>
    </div>
  )

}

export default App
