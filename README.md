# Rick and Morty API Playground

## Overview

### About
This project is a Rick and Morty character explorer web application built with Vue 3, TypeScript, TailwindCSS, and Vue Query.
Users can browse characters, search by name, paginate results, and simulate network conditions (normal, degraded, poor) to test app behavior under slow or unstable networks.

### Choice of API
The reason the Rick and Morty API was chosen due to: 
- I like the series
- Cleanly formatted response
- Good documentation by the team, making building with it easy

### Time Spent
I spent about 8 hours on this. 

## Features
- Fetch and display characters from the Rick and Morty API
- Search characters by name
- Pagination for large result sets
- Skeleton loading states while fetching data
- Network throttler to simulate different network speeds:
    - Normal (green)
    - Degraded (yellow)
    - Poor (red) with optional random failures
- Responsive layout for mobile, tablet, and desktop

## Prerequisites
- Node.js (v22)
- npm or yarn package manager
- Git

## Setup Instructions

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/rick-and-morty-api-playground.git
cd rick-and-morty-api-playground
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

### 3. Run the Project
```bash
npm start
# or
yarn start
```

## Development
For development mode with hot reloading:
```bash
npm run dev
```

## Contributing
Please follow the existing code style and submit pull requests for any improvements.

## License
This project is licensed under the MIT License.
