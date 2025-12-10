# Project Report: Stride Experiment Tool & Analysis of CNN Operations

## 1. Introduction

### Concept Definition
The **Stride Experiment Tool** is an interactive visualization application designed to demonstrate the mechanics of Convolutional Neural Networks (CNNs). Specifically, it focuses on the concept of **Stride**, along with related hyperparameters like **Kernel Size** and **Padding**. It also provides a detailed **Analysis View** to break down the mathematical derivation for any given configuration.

### Historical Background and Relevance
Convolutional Neural Networks (CNNs) were inspired by biological processes in that the connectivity pattern between neurons resembles the organization of the animal visual cortex. LeCun et al. (1989) pioneered the use of CNNs for digit recognition. Over time, architectures like AlexNet, VGG, and ResNet have become foundational in Computer Vision.

Understanding how dimensions satisfy layer constraints is crucial for designing these architectures. "Stride" determines how the filter moves across the input image. A stride of 1 moves the filter one pixel at a time, capturing fine details. A stride of 2 skips pixels, effectively downsampling the spatial dimensions and reducing computational cost.

### Usage in ML/DL
In Machine Learning and Deep Learning:
*   **Dimensionality Reduction**: Larger strides (e.g., 2) replace pooling layers to reduce spatial dimensions.
*   **Feature Extraction**: Strides govern how densely the input is scanned for features.
*   **Computational Efficiency**: Higher strides reduce the number of operations required for the next layer.

---

## 2. Mathematical Insights

### The Convolution Equation
The spatial size of the output feature map ($O$) is calculated based on the Input size ($I$), Kernel size ($K$), Padding ($P$), and Stride ($S$).

**Formula:**
$$ O = \left\lfloor \frac{I - K + 2P}{S} \right\rfloor + 1 $$

### Derivation & Intuition
*   **$(I - K)$**: The range of valid positions for the kernel without padding.
*   **$+ 2P$**: Padding increases the effective size of the input, allowing the kernel to center on border pixels.
*   **$/ S$**: Stride divides the total traversable distance. If stride is 2, we take half as many steps.
*   **$+ 1$**: We add 1 because the first position (index 0) counts as a valid step.
*   **$\lfloor \dots \rfloor$ (Floor)**: If the kernel cannot fit perfectly into the final section, that section is ignored specific to valid convolution arithmetic.

---

## 3. Example & Diagram

### Intuitive Example
Let's consider a simple scenario:
*   **Input ($I$)**: $6 \times 6$ image
*   **Kernel ($K$)**: $3 \times 3$ filter
*   **Padding ($P$)**: $0$
*   **Stride ($S$)**: $1$

**Calculation:**
$$ O = \left\lfloor \frac{6 - 3 + 2(0)}{1} \right\rfloor + 1 $$
$$ O = \left\lfloor \frac{3}{1} \right\rfloor + 1 = 3 + 1 = 4 $$

**Result**: A $4 \times 4$ output feature map.

### Block Structure Diagram
```mermaid
graph LR
    Input[Input Grid 6x6] -->|Convolution Loop| Process{Stride & Kernel Logic}
    Process -->|Calculation| Formula[ (I-K+2P)/S + 1 ]
    Formula --> Output[Output Grid 4x4]

    style Input fill:#e1f5fe,stroke:#01579b
    style Output fill:#fff3e0,stroke:#ff6f00
```

---

## 4. Implementation & Deployment

### Implementation of the Tool
This project is a web-based simulator built to verify the mathematical theoretical concepts of CNNs instantly.

#### 1. Dataset Used
*   **Synthetic Data**: The tool does not use a static image dataset (like MNIST). Instead, it generates **dynamic grid data** in real-time. The "pixels" are represented by div elements in a grid layout to allow for clear visual distinction between padding (0 values) and actual input data (I values).

#### 2. Preprocessing & State Management
*   **React State**: The application uses `useState` hooks to manage:
    *   `inputSize`
    *   `kernelSize`
    *   `stride`
    *   `padding`
*   **Grid Generation**: Arrays are created dynamically based on `inputSize + 2 * padding`.

#### 3. Model Logic (The "Brain")
The core logic resides in `App.jsx`. It acts as the inference engine:
```javascript
const outputSize = Math.floor((inputSize - kernelSize + 2 * padding) / stride) + 1;
```
It also calculates the **Receptive Field** logic: for a given output pixel $(r, c)$, the corresponding input window starts at:
*   $StartRow = r \times Stride$
*   $StartCol = c \times Stride$

#### 4. Experiment Analysis (ResultView)
A dedicated `ResultView.jsx` component was implemented to provide a comprehensive breakdown:
*   **Resultant Statistics**: Calculates reduction percentage (e.g., "Spatial size reduced by 75%").
*   **Derivation**: Displays the plug-and-play math equation for the user's specific values.
*   **Code Structure**: Conditional rendering in `App.jsx` toggles between the experiment grid and this analysis report.

#### 4. Tools Used
*   **Frontend Library**: React 19 (for component-based architecture).
*   **Build Tool**: Vite (for rapid development and bundling).
*   **Styling**: Vanilla CSS (for grid layouts and scanner animations).
*   **Logic**: JavaScript (ES6+).

#### 5. Deployment
*   **Exporting**: The project is built using `npm run build`, creating a static `dist` folder.
*   **Hosting**: This static bundle can be deployed to Vercel, Netlify, or GitHub Pages.
*   **Interface**: The final product is a responsive Web UI.

---

## 5. Explanation of Working (Pipeline)

### 1. Input → Processing
The user defines the hyperparameters using range sliders.
*   **Input**: User selects $N=6, K=3, S=1, P=0$.
*   **Processing**: React triggers a re-render. The `outputSize` variable is recalculated immediately.

### 2. Visualization Architecture
*   **Input Grid Construction**: A CSS Grid is generated with `repeat(N, 40px)` columns. Padding cells are conditioned using:
    ```javascript
    if (r < padding || r >= padding + size || ...)
    ```
    These cells are styled differently to visually distinguish valid data from padding.

### 3. Feature Extraction (Simulation)
*   **The Scan**: When "Visualize Scan" is clicked, a JavaScript timer (`setInterval`) mimics the sliding window.
*   **State Update**: Every 500ms, the `hoveredOutput` coordinates $(r, c)$ increment.
*   **Highlighting**: The application utilizes the math logic to highlight the $K \times K$ block on the input grid corresponding to the current output pixel.

### 4. Output Generation
*   The Output Grid is rendered based on the calculated $O$. Interactive listeners (`onMouseEnter`) allow manual exploration of the convolution mapping.

### 5. Mathematical Verification (Analysis View)
*   User clicks "View Analysis".
*   The tool computes the **Reduction Ratio** ($1 - \frac{OutputArea}{InputArea}$) and displays it.
*   It renders the step-by-step substitution of variables into the convolution formula to prove the result.

---

## 6. Case Study (Working of Your Project)

### Real-Time Example
**Scenario**: A user wants to understand why their Convolutional layer is throwing a "Dimension Mismatch" error in PyTorch.
*   **Input**: They have a $32 \times 32$ image.
*   **Kernel**: $5$.
*   **Stride**: $2$.
*   **Padding**: $0$.
*   **Expected**: They might guess size 16.

**Using the Tool**:
1.  Set Input to 10 (scaled down representation).
2.  Set $K=5, S=2$.
3.  The tool immediately displays formula: $\lfloor (10 - 5)/2 \rfloor + 1 = \lfloor 2.5 \rfloor + 1 = 3$.
4.  **Observation**: The integer floor operation drops the last section if the kernel doesn't fit. The user realizes 32 doesn't divide cleanly with this configuration without specific padding.

### Challenges Solved
1.  **Visualizing Padding**: It's hard to visualize "zero-padding" mentally. This tool explicitly draws the padding pixels around the core input.
2.  **Stride Impact**: The animation shows the kernel "jumping" 2 steps, visually reinforcing the concept of downsampling.

---

## 7. Results & Discussion

### Accuracy & Metrics
Since this is a deterministic mathematical tool, the accuracy is **100%** with respect to the theoretical convolution formula used in frameworks like TensorFlow and PyTorch.

### Observations
*   **Loss Curves**: N/A (No training involved).
*   **Responsiveness**: The tool updates in $<16ms$ (60fps), providing immediate feedback.

### Limitations
*   Maximum Input Size is capped at 10 for UI clarity (drawing a pixel-perfect 224x224 grid would be too small to be educational).
*   Currently only supports Square inputs and kernels ($H=W$).

---

## 8. Conclusion

### Summary
The **Stride Experiment Tool** successfully bridges the gap between the algebraic definition of Convolution layers and their geometric reality. By manipulating N, K, S, and P, users get an intuitive "feel" for how feature maps shrink or grow.

### Strengths
1.  **Interactivity**: Change variables and see results instantly.
2.  **Visual Feedback**: The connection between Output Pixel $\leftrightarrow$ Input Region is made explicit through hovering.
3.  **Educational Value**: Reduces the complexity of debugging dimension errors in Deep Learning models.

### Future Improvements
1.  **3D/Channel Support**: Visualize depth (RGB channels).
2.  **Dilation**: Add support for dilated convolutions (Atrous convolution).
3.  **Code Export**: Generate the equivalent PyTorch (`nn.Conv2d`) or Keras layer code snippet based on selected parameters.
