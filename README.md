# Stride Experiment Tool

A dynamic and interactive visualization tool designed to help users understand the mechanics of Convolutional Neural Network (CNN) operations. Specifically, it demonstrates how hyperparameters like **Stride**, **Kernel Size**, **Padding**, and **Input Size** mathematically and visually impact the output feature map.

## 🚀 Features

- **Interactive Controls**: Adjust Input Size, Kernel Size, Stride, and Padding in real-time.
- **Formula Visualization**: See the exact mathematical formula used to calculate the output size:  
  `Output Size = ⌊(Input - Kernel + 2*Padding) / Stride⌋ + 1`
- **Dynamic Grid Visualization**:
  - **Input Grid**: Visualizes the input feature map, identifying actual input pixels vs. padding pixels.
  - **Output Grid**: Visualizes the resulting feature map dimensions.
- **Scan Animation**: Watch the kernel slide across the input grid step-by-step to understand the convolution process.
- **Interactive Receptive Field**: Hover over any pixel in the output grid to see exactly which pixels in the input grid contributed to it (the receptive field).

## 🛠️ Technology Stack

- **React**: For building the component-based UI and handling state.
- **Vite**: For fast development and building.
- **CSS**: Custom styling for grids, animations, and responsive layout.

## 📦 Installation & Usage

1. **Clone the repository**:
   ```bash
   git clone https://github.com/SudoAnirudh/stride_experiment_tool.git
   cd stride_experiment_tool
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to the URL shown in the terminal (usually `http://localhost:5173/`).

## 🧮 How to Use

1. **Adjust Parameters**: Use the sliders at the top to change:
   - **Input Size (N)**: Size of the input image/matrix.
   - **Kernel Size (K)**: Size of the sliding window (filter).
   - **Stride (S)**: Step size of the kernel movement.
   - **Padding (P)**: Zero-padding added around the border.
2. **Observe Changes**: 
   - Watch how the "Output Size Formula" updates instantly.
   - See the grid sizes change effectively.
3. **Visualize**: 
   - Click **"Visualize Scan"** to see an animation of the convolution operation.
   - Hover over the **Output Feature Map** cells to highlight the corresponding kernel window on the **Input Grid**.

## 📝 License

This project is open-source and available for educational purposes.
