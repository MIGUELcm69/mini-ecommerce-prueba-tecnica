from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import sqlite3



app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


def init_db():
    conn = sqlite3.connect("database.db")
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS compras (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            producto TEXT,
            precio REAL
        )
    """)
    conn.commit()
    conn.close()

init_db()

class Product(BaseModel):
    id: int
    name: str
    price: float

class Cart(BaseModel):
    products: List[Product]

@app.get("/products")
def get_products():
    return [
        {"id": 1, "name": "Teclado Mecánico", "price": 120.0},
        {"id": 2, "name": "Monitor 24 Pulgadas", "price": 250.5},
        {"id": 3, "name": "Mouse Gamer", "price": 45.0},
        {"id": 4, "name": "Audífonos Bluetooth", "price": 80.0},
        {"id": 5, "name": "Silla gamer", "price": 300.0}
    ]

@app.post("/cart")
def save_cart(cart: Cart):
    conn = sqlite3.connect("database.db")
    cursor = conn.cursor()
    for p in cart.products:
        cursor.execute("INSERT INTO compras (producto, precio) VALUES (?, ?)", (p.name, p.price))
    conn.commit()
    conn.close()
    return {"message": "Carrito guardado en SQLite"}