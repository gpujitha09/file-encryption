# PIN-Based File and Folder Encryption System

A secure file and folder encryption system that protects user data using a PIN-based authentication mechanism. Built as a Major Project, the system allows users to select any file or folder from their device and encrypt it using a user-defined PIN. Once encrypted, the data becomes inaccessible and unreadable without proper authentication.

## Key Features
- **File & Folder Encryption:** Securely encrypt any file format.
- **PIN-Based Access Control:** Generate robust encryption keys derived from a 6-digit PIN.
- **AES-256-GCM:** Uses industry-standard cryptography via the Web Crypto API.
- **Client-Side Processing:** All cryptographic operations happen exclusively in the browser for maximum data privacy.
- **Modern UI:** Features a dynamic, secure "terminal/vault" aesthetic. 

## How it Works
1. When a user drops a file in the Encrypt tab, they supply a 6-digit PIN.
2. The PIN runs through **PBKDF2** (with 310,000 iterations) to derive a strong AES-256 key.
3. The file is encrypted via **AES-GCM**, securely hashing the file to prevent unauthorized modifications.
4. To decrypt the `.enc` file, the user simply supplies the exact original PIN.

## Setup and Run
This project runs entirely on the browser using React and Vite.

1. Clone the repository
2. Install dependencies: `npm install`
3. Start the dev server: `npm run dev`
4. Open the provided `localhost` URL in your browser.
