# Microservices Lab Architecture (Option B - Implemented)

This project implements the **Microservices Lab** using **Option B** stacks:

- `item-service`: Node.js + Express (port 8081)
- `order-service`: Go + Gin (port 8082)
- `payment-service`: Python + Flask (port 8083)
- `api-gateway`: Node.js + Express (port 8080) acting as the single entry point

All services run in Docker containers and are wired together with `docker-compose`.

## Prerequisites

- Docker and Docker Compose installed
- (Optional) Node.js, Go, and Python if you want to run services locally without Docker

## Running with Docker Compose

From the project root:

```bash
docker-compose build
docker-compose up
```

This will start:

- API Gateway on `http://localhost:8080`
- Item Service on `http://localhost:8081`
- Order Service on `http://localhost:8082`
- Payment Service on `http://localhost:8083`

All **client calls should go through the gateway** on port 8080.

## API Endpoints (through API Gateway)

Base URL: `http://localhost:8080`

### Item Service

- **GET `/items`**  
  - Returns list of all items.  
  - Example response:

    ```json
    ["Book", "Laptop", "Phone"]
    ```

- **POST `/items`**  
  - Creates a new item.  
  - Sample body:

    ```json
    {
      "name": "Headphones"
    }
    ```

- **GET `/items/{id}`**  
  - Returns item by index (0-based).  
  - 404 if index is out of range.

### Order Service

- **GET `/orders`**  
  - Returns list of all orders.

- **POST `/orders`**  
  - Places a new order.  
  - Sample body:

    ```json
    {
      "item": "Laptop",
      "quantity": 2,
      "customerId": "C001"
    }
    ```

- **GET `/orders/{id}`**  
  - Returns order by ID.  
  - 404 if order not found.

### Payment Service

- **GET `/payments`**  
  - Returns list of all payments.

- **POST `/payments/process`**  
  - Processes a payment.  
  - Sample body:

    ```json
    {
      "orderId": 1,
      "amount": 1299.99,
      "method": "CARD"
    }
    ```

- **GET `/payments/{id}`**  
  - Returns payment by ID.  
  - 404 if payment not found.

## Testing with Postman

1. Open Postman.
2. Create a new collection called **"Microservices Lab"**.
3. Add the following requests (all pointing to `http://localhost:8080`):
   - `GET /items`
   - `POST /items` with JSON body:

     ```json
     {
       "name": "Headphones"
     }
     ```

   - `GET /items/0`
   - `GET /orders`
   - `POST /orders` with JSON body:

     ```json
     {
       "item": "Laptop",
       "quantity": 2,
       "customerId": "C001"
     }
     ```

   - `GET /orders/1`
   - `GET /payments`
   - `POST /payments/process` with JSON body:

     ```json
     {
       "orderId": 1,
       "amount": 1299.99,
       "method": "CARD"
     }
     ```

   - `GET /payments/1`

4. Ensure `docker-compose up` is running before you send requests.
5. Verify:
   - **200 OK** for successful GET requests.
   - **201 Created** for successful POST requests.

