🔗 SwiftLink - URL Shortener
A sleek, high-performance MERN stack application designed to transform long, cumbersome URLs into clean, shareable links with instant QR code generation.

 🚀 Key Features
* Instant Shortening: Transform URLs in milliseconds with optimized redirection logic.
* Custom Aliases: Choose your own easy-to-remember slugs for personalized branding.
* QR Code Suite: Automatic generation and one-click download of high-resolution QR codes for every link.
* Link History: View and manage your "Recent Links" with a persistent dashboard powered by MongoDB.
* Modern UI: A responsive, mobile-first dark-mode interface built with Tailwind CSS.

  🛠️ Technical Implementation
  
Frontend
  * React.js: Used for a dynamic, single-page application (SPA) experience.
  * Tailwind CSS: Focused on clean typography and intuitive interaction states.
  * Clipboard API: Integrated for seamless one-click copying of shortened links.
Backend
  * Node.js & Express.js: Built a RESTful API to handle link generation and redirection.
  * MongoDB Atlas: Used for data persistence, mapping unique IDs to original URLs.
  * Redirection Logic: Implemented using HTTP 301 (Permanent) and 302 (Found) status codes to ensure fast routing.
