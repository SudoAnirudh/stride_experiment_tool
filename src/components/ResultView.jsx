import React from 'react';
import './ResultView.css';

const ResultView = ({ inputSize, kernelSize, stride, padding, onBack }) => {
    const outputSize = Math.floor((inputSize - kernelSize + 2 * padding) / stride) + 1;
    const inputArea = inputSize * inputSize;
    const outputArea = outputSize * outputSize;
    const reductionPercentage = ((1 - outputArea / inputArea) * 100).toFixed(1);
    const isValid = outputSize > 0;

    return (
        <div className="result-container animate-fade-in">
            <div className="result-header">
                <h2>Experiment Analysis & Results</h2>
                <p className="subtitle">Detailed breakdown of your convolution configuration</p>
            </div>

            <div className="stats-grid">
                <div className="stat-card primary">
                    <div className="stat-label">Output Dimension</div>
                    <div className="stat-value">{outputSize} × {outputSize}</div>
                    <div className="stat-sub">Feature Map Size</div>
                </div>

                <div className="stat-card">
                    <div className="stat-label">Reduction Ratio</div>
                    <div className="stat-value">{reductionPercentage}%</div>
                    <div className="stat-sub">Spatial Information Compressed</div>
                </div>

                <div className="stat-card">
                    <div className="stat-label">Kernel Coverage</div>
                    <div className="stat-value">{kernelSize} × {kernelSize}</div>
                    <div className="stat-sub">Receptive Field / Op</div>
                </div>
            </div>

            <div className="analysis-section">
                <div className="formula-card">
                    <h3>Mathematical Derivation</h3>
                    <div className="equation">
                        O = ⌊<span className="var">I</span> - <span className="var">K</span> + 2<span className="var">P</span> / <span className="var">S</span>⌋ + 1
                    </div>
                    <div className="equation-plug">
                        {outputSize} = ⌊{inputSize} - {kernelSize} + 2({padding}) / {stride}⌋ + 1
                    </div>
                    <p className="description">
                        With a stride of <strong>{stride}</strong>, the kernel skips <strong>{stride - 1}</strong> pixel(s) between each step.
                        {padding > 0 && ` A padding of ${padding} was applied to preserve border information.`}
                    </p>
                </div>

                <div className="visual-summary">
                    <h3>Configuration Summary</h3>
                    <table className="summary-table">
                        <tbody>
                            <tr>
                                <td>Input Image</td>
                                <td className="value">{inputSize} px²</td>
                            </tr>
                            <tr>
                                <td>Filter Size</td>
                                <td className="value">{kernelSize} px</td>
                            </tr>
                            <tr>
                                <td>Stride Step</td>
                                <td className="value">{stride} px</td>
                            </tr>
                            <tr>
                                <td>Effective Input</td>
                                <td className="value">{inputSize + 2 * padding} px² (with pad)</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {!isValid && (
                <div className="error-banner">
                    Warning: This configuration results in an invalid output dimension.
                </div>
            )}

            <div className="action-area">
                <button className="back-btn" onClick={onBack}>
                    ← Back to Experiment
                </button>
            </div>
        </div>
    );
};

export default ResultView;
