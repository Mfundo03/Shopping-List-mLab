# Shopping List Application

This is a shopping list application built with React and TypeScript. The application utilizes json-server for a mock backend and Redux for state management. It includes user authentication, profile management, and shopping list functionalities.

## Features

- User Authentication: Users can register and log in to their accounts.
- Profile Management: Users can view and update their profiles.
- Shopping List: Users can create, read, update, and delete shopping list items.

## Technologies Used

- React
- TypeScript
- Redux
- json-server
- CSS for styling

## Getting Started

### Prerequisites

- Node.js
- npm or yarn

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd shopping-list-app
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Set up the json-server:
   ```
   npm install -g json-server
   ```

5. Start the json-server:
   ```
   json-server --watch db.json --port 5000
   ```

6. Start the React application:
   ```
   npm start
   ```

### Usage

- Visit `http://localhost:3000` to access the application.
- Register a new account or log in with an existing account.
- Manage your shopping list items through the application interface.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.

## License

This project is licensed under the MIT License.