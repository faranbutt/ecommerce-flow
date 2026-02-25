# EcommerceFlow 🚀

A modern, high-performance microservices architecture built with NestJS, Nx Monorepo, and gRPC. This project demonstrates how to handle complex distributed systems with an API Gateway and multiple specialized backend services.

## 🏗 Architecture Overview

The system is composed of several microservices, each responsible for a specific domain, ensuring high scalability and maintainability.

- API Gateway: The entry point for all client requests. It handles routing and communication with downstream services.
- Product Service: Manages the product catalog. Communication is handled via gRPC for high-speed, type-safe data exchange.
- Order Service: Manages customer orders and checkout flows (TCP).
- Payment Service: Handles transaction processing (TCP).
- User Service: Manages user profiles and authentication (TCP).



## 🛠 Tech Stack

- Framework: NestJS
- Monorepo Tooling: Nx
- Communication Protocols: 
  - gRPC: Used for the Product Service (Protocol Buffers).
  - TCP: Used for internal service-to-service communication.
- Language: TypeScript

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:
- Node.js (v18 or higher)
- npm or yarn
- Docker

### Installation
```bash
1. Clone the repository:
   git clone https://github.com/faranbutt/ecommerce-flow
   cd ecommerce-flow

2. Install dependencies:
   npm install
```
### Running the Project

To start all services simultaneously in development mode with streamed logs, run:
```bash
nx run-many -t serve --output-style=stream

``` 
## 📡 Service Communication

| Service | Protocol | Port |
| :--- | :--- | :--- |
| API Gateway | HTTP | 3000 |
| Product Service | gRPC | 50051 |
| Order Service | TCP | 3001 |
| User Service | TCP | 3002 |
| Payment Service | TCP | 3003 |

### gRPC Implementation
The Product service uses .proto files to define the data structure. This ensures that the Gateway and the Product service are always in sync regarding the data they exchange.



## 📂 Project Structure
```bash
my-workspace/
├── apps/
│   ├── api-gateway/     # Entry point
│   ├── order-service/   # Order Logic
│   ├── product-service/ # Product Logic (gRPC)
│   ├── payment-service/ # Payment Logic
│   └── user-service/    # User Management
├── libs/                # Shared interfaces and utils
└── proto/               # Protocol Buffer definitions
```
---
Created with ❤️ by Faran