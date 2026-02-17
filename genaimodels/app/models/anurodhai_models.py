from pydantic import BaseModel

# Order Status Models
class OrderStatusRequest(BaseModel):
    order_id: str
    customer_id: str

class OrderStatusResponse(BaseModel):
    status: str
    estimated_delivery: str

# Invoice Models
class InvoiceRequest(BaseModel):
    order_id: str
    items: list[str]
    total_amount: float
    customer_email: str

class InvoiceResponse(BaseModel):
    invoice_id: str
    status: str
    amount_due: float

# Return Models
class ReturnRequest(BaseModel):
    order_id: str
    reason: str
    customer_id: str

class ReturnResponse(BaseModel):
    status: str
    refund_amount: float
    expected_return_date: str

# Call Request Models
class CallRequest(BaseModel):
    customer_id: str
    query: str

class CallResponse(BaseModel):
    status: str
    callback_time: str

# Cancel Order Models
class CancelOrderRequest(BaseModel):
    order_id: str
    reason: str
    customer_id: str

class CancelOrderResponse(BaseModel):
    status: str
    refund_amount: float
    cancellation_time: str

# Shipping Update Models
class ShippingUpdateRequest(BaseModel):
    order_id: str
    tracking_number: str
    carrier_name: str

class ShippingUpdateResponse(BaseModel):
    status: str
    estimated_delivery: str
    tracking_url: str

# Prompt Request Model
class PromptRequest(BaseModel):
    prompt: str
