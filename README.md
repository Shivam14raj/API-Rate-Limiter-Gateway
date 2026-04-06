# Rate Limiter API Gateway

An **IP-based API Rate Limiter** built with **Express.js** and **Redis**.  
This project demonstrates how to handle API abuse, limit requests per IP, and simulate real-world traffic control using TTL-based counters in Redis.  

---

## Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Setup & Installation](#setup--installation)
- [Usage](#usage)
- [Testing](#testing)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

---

## Overview
Modern APIs need protection from abuse and DDoS-like traffic. This project implements a **Rate Limiter Gateway** that:

- Tracks requests per IP
- Blocks excessive requests (429 Too Many Requests)
- Automatically resets request counts using TTL in Redis
- Works for **IPv4, IPv6, and localhost IPs**

This project is **production-style**, focusing on backend design and system thinking.

---

## Features
- **IP-based request limiting**  
- **TTL-based counters** using Redis to automatically reset counts  
- **Debug endpoint** to monitor live request counts and Redis keys  
- Handles **IPv4, IPv6, and localhost traffic**  
- Easy to extend for multiple routes or complex rules  

---

## Tech Stack
- **Node.js**  
- **Express.js** – API framework  
- **Redis** – In-memory database for counters  
- **Postman** – API testing  
- **npm** – Dependency management
**Flow:**
1. Client sends a request
2. Middleware checks Redis for request count of client IP
3. If count > limit → respond with `429 Too Many Requests`
4. Otherwise → increment count and forward request
5. TTL resets the count automatically after configured seconds  

---

## Setup & Installation

### Prerequisites
- Node.js >= 18
- npm
- Redis server or Redis cloud account  

### Clone Repository
``` bash
git clone https://github.com/Shivam14raj/API-Rate-Limiter-Gateway.git
cd API-Rate-Limiter-Gateway


```
Install Dependencies
npm install

Start Server
node server.js

Server will run at http://localhost:3000/.

Test API
Open Postman
Send GET requests to /
After exceeding the configured limit (default 5 requests / 10 seconds), you’ll get:
{
  "message": "Too many requests"
}


***Contributing***
Fork the repo
Create a feature branch (git checkout -b feature-name)
Commit changes (git commit -m "Feature added")
Push to branch (git push origin feature-name)
Open a Pull Request

***License***

This project is licensed under MIT License.




---

## Architecture
