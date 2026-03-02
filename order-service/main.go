package main

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

type Order struct {
	ID         int    `json:"id"`
	Item       string `json:"item"`
	Quantity   int    `json:"quantity"`
	CustomerID string `json:"customerId"`
	Status     string `json:"status"`
}

var (
	orders []Order
	nextID = 1
)

func getOrders(c *gin.Context) {
	c.JSON(http.StatusOK, orders)
}

func placeOrder(c *gin.Context) {
	var input struct {
		Item       string `json:"item" binding:"required"`
		Quantity   int    `json:"quantity" binding:"required"`
		CustomerID string `json:"customerId" binding:"required"`
	}

	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid order payload"})
		return
	}

	order := Order{
		ID:         nextID,
		Item:       input.Item,
		Quantity:   input.Quantity,
		CustomerID: input.CustomerID,
		Status:     "PENDING",
	}
	nextID++
	orders = append(orders, order)

	c.JSON(http.StatusCreated, order)
}

func getOrderByID(c *gin.Context) {
	idParam := c.Param("id")
	id, err := strconv.Atoi(idParam)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid order id"})
		return
	}

	for _, order := range orders {
		if order.ID == id {
			c.JSON(http.StatusOK, order)
			return
		}
	}

	c.JSON(http.StatusNotFound, gin.H{"error": "Order not found"})
}

func main() {
	router := gin.Default()

	router.GET("/orders", getOrders)
	router.POST("/orders", placeOrder)
	router.GET("/orders/:id", getOrderByID)

	port := "8082"
	if err := router.Run(":" + port); err != nil {
		panic(err)
	}
}

