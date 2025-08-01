# egrn-visualizer

## Overview
The egrn-visualizer project is a client-server application designed to provide a web interface for inputting cadastral numbers and processing XML responses from a specified API. The application consists of a React-based client and an Express-based server.

## Project Structure
```
egrn-visualizer
├── client                # Client application
│   ├── public            # Public assets
│   │   └── index.html    # Main HTML file
│   ├── src               # Source files for the client
│   │   ├── App.tsx       # Main React component
│   │   ├── components     # React components
│   │   │   └── InputForm.tsx # Input form component
│   │   ├── services      # API service functions
│   │   │   └── apiService.ts # API request functions
│   │   └── styles        # CSS styles
│   │       └── App.css   # Styles for the application
│   ├── package.json      # Client package configuration
│   └── tsconfig.json     # TypeScript configuration for the client
├── server                # Server application
│   ├── src               # Source files for the server
│   │   ├── app.ts        # Entry point for the server
│   │   ├── controllers   # Controllers for handling requests
│   │   │   └── registryController.ts # Controller for registry records
│   │   ├── routes        # Route definitions
│   │   │   └── registryRoutes.ts # Routes for fetching records
│   │   └── services      # Services for processing data
│   │       └── xmlParser.ts # XML parsing functions
│   ├── package.json      # Server package configuration
│   └── tsconfig.json     # TypeScript configuration for the server
├── requirements           # Project requirements
│   └── technical_specification.md # Technical specification document
└── README.md             # Project documentation
```

## Setup Instructions

### Client
1. Navigate to the `client` directory.
2. Install dependencies using npm:
   ```
   npm install
   ```
3. Start the client application:
   ```
   npm start
   ```

### Server
1. Navigate to the `server` directory.
2. Install dependencies using npm:
   ```
   npm install
   ```
3. Start the server application:
   ```
   npm start
   ```

## Usage
- Open your web browser and navigate to `http://localhost:3000` to access the client application.
- Enter a cadastral number in the input field and click the "Получить" button to fetch data from the API.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.