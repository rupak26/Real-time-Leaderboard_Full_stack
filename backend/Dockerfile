FROM golang:1.24-alpine AS builder

RUN apk add --no-cache git

WORKDIR /app

COPY go.mod go.sum ./
RUN go mod download

COPY . .

RUN go build -o main .


FROM alpine:latest

WORKDIR /app


RUN apk add --no-cache libc6-compat

COPY --from=builder /app/main .

COPY --from=builder /app/.env .

COPY --from=builder /app/migrations ./migrations

EXPOSE 8080

CMD ["./main"]
