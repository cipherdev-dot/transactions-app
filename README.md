# Transactions App

A modern React-based transaction dashboard that displays financial transaction data with filtering capabilities. Built with TypeScript, Vite, and Tailwind CSS v4.

## Tech Stack

- **Frontend**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **Development**: ESLint for code quality

## Setup Instructions

### Prerequisites

- Node.js v18 
- npm 

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd transactions-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## My Approach

I started by creating a clean, minimal setup using Vite's React TypeScript template, then systematically built the core functionality:

1. **Data Structure**: Created TypeScript interfaces for transaction data with proper typing
2. **Component Design**: Built a single-page application with filtering logic using React hooks
3. **Styling**: Implemented responsive design using Tailwind CSS v4 with custom status styling
4. **User Experience**: Added intuitive filtering and clear visual feedback for different transaction statuses

## AI Tools Used

### Cline (Claude-powered coding assistant)
- **Code Generation**: Used to scaffold the initial React TypeScript project structure
- **Component Implementation**: Generated the main App component with filtering logic
- **Dependency Management**: Helped resolve package installation issues (specifically `@tailwindcss/vite`)
- **Code Review**: Assisted with code organization and best practices

### Development Workflow
- **Iterative Development**: Used AI to generate initial code structure, then refined and customized it
- **Problem Solving**: Leveraged AI for debugging and resolving configuration issues

## What I'd Improve with More Time

### Features to Add
- **Search Functionality**: Add search by transaction ID or amount range
- **Pagination**: Implement pagination for large datasets
- **Sorting**: Add column sorting capabilities (by date, amount, status)
- **Export**: Add CSV/Excel export functionality
- **Date Range Filter**: Filter transactions by custom date ranges

