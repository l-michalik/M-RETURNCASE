from typing import Annotated, Literal

from pydantic import BaseModel, Field, PositiveInt


class Account(BaseModel):
    id: str
    name: str
    role: Literal["Klient", "Pracownik"]
    initials: str
    color: Literal["blue", "teal"]


class OrderItem(BaseModel):
    id: str
    name: str
    keywords: list[Annotated[list[str], Field(min_length=1)]]
    quantity: PositiveInt


class Order(BaseModel):
    accountId: str
    number: str
    status: Literal["paid", "returned", "awaitingDecision"]
    items: list[OrderItem]


class Shipment(BaseModel):
    number: str
    address: list[str]


class CustomerCase(BaseModel):
    id: str
    accountId: str
    orderNumber: str
    type: Literal["Zwrot", "Reklamacja"]
    status: Literal["completed", "awaitingDecision", "awaitingShipment"]
    payout: Literal["paid", "awaitingDecision", "awaitingPackage"]
    shipment: Shipment | None = None


class DemoData(BaseModel):
    accounts: list[Account] = Field(min_length=1)
    orders: list[Order]
    cases: list[CustomerCase]
