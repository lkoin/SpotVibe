# SpotVibe

SpotVibe is a spot discovery app for finding and exploring places that match your mood or interests.

## Tech stack

- **Backend:** Java, Spring Boot, REST API, Spring Data JPA, and H2 database
- **Mobile frontend:** React Native with Expo

## Prerequisites

- Java 21
- Node.js and npm

## Run the backend

From the `api` directory, start the Spring Boot API:

```powershell
.\mvnw spring-boot:run
```

The API runs locally using H2 for development data storage.

## Run the mobile app

From the `mobile` directory, install dependencies and start Expo:

```powershell
npm install
npx expo start
```

Use the Expo Go app, an emulator, or a browser to open the project.

## Expo API connection

When testing on a physical device, `localhost` points to the device rather than your computer. Configure the mobile app's API base URL with your computer's local network IP address (for example, `http://192.168.1.10:<port>`). Ensure the phone and computer are connected to the same Wi-Fi network and that the backend port is reachable through the firewall.
