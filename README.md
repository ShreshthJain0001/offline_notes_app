the final apk link is here: 
https://expo.dev/accounts/shreshth_jain/projects/offline-notes-app/builds/1d940887-7c7e-4297-b291-9451ddfa32c4

# Setup Instructions
1. Clone the repository
git clone YOUR_REPO_URL
cd offline-notes-app
2. Install dependencies
npm install
3. Start the Expo development server
npm start
4. Run on device
Scan QR using Expo Go (Android)
Or press a to open Android emulator

#Libraries used in this project are: 
| Library                                       | Purpose                         |
| --------------------------------------------- | ------------------------------- |
| **expo**                                      | Core Expo framework             |
| **react-native**                              | UI and components               |
| **@react-navigation/native**                  | Navigation system               |
| **@react-navigation/native-stack**            | Stack navigation                |
| **@react-native-async-storage/async-storage** | Local storage for users + notes |
| **expo-image-picker**                         | Pick images from device         |
| **expo-file-system**                          | Handle local files              |
| **UUID / nanoid**                             | For generating note IDs         |

#Known Issues / Incomplete Parts
*No cloud sync — app is offline only.
*Login is local only (no backend).
*Limited error handling for corrupted storage.
*Editing images replaces previous one (no multi-image support).
*App does not support dark mode.
