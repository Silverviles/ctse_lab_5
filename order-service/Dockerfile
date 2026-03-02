FROM golang:1.22-alpine AS build

WORKDIR /src

COPY go.mod ./
RUN go mod download

COPY . .

RUN go build -o order-service

FROM alpine:latest

WORKDIR /app

COPY --from=build /src/order-service .

EXPOSE 8082

CMD ["./order-service"]

