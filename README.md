# Neural Network Playground (Neural Lab)

A small, browser-based deep-learning teaching playground. Build and train a feed-forward neural network interactively, inspect its weights and learning curves, and compare predictions on held-out data.

## Run locally

No Python, package installation, API keys, or external libraries are required. Open `index.html` in a modern browser, or serve this directory:

```bash
python -m http.server 8080
```

Visit http://localhost:8080.

## Features

- Four generated binary-classification datasets: XOR, concentric circles, spirals and clusters.
- Configurable hidden architecture (up to four layers), number of neurons, ReLU, tanh and sigmoid activations.
- Manual forward propagation and backpropagation in JavaScript, with adjustable learning rate, training split and epoch count.
- Canvas visualizations of the network, decision boundary, train/test loss and held-out accuracy.
- Deterministic seeded data and weight initialization; reset for repeatable experiments.

## Learning exercise

Start with XOR, train a small network, then change its width and activation. Compare training and test loss rather than treating training accuracy alone as generalization.

The datasets are synthetic and the app is an educational demonstration, not a production training framework. All computations occur in the browser.

## Source

`index.html` contains the HTML, CSS, canvas rendering and the JavaScript neural-network implementation.
