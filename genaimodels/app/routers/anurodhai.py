from fastapi import APIRouter, HTTPException
from app.models.anurodhai_models import OrderStatusRequest, OrderStatusResponse
from app.models.anurodhai_models import InvoiceRequest, InvoiceResponse
from app.models.anurodhai_models import ReturnRequest, ReturnResponse
from app.models.anurodhai_models import CallRequest, CallResponse
from app.models.anurodhai_models import CancelOrderRequest, CancelOrderResponse
from app.models.anurodhai_models import ShippingUpdateRequest, ShippingUpdateResponse
from app.models.anurodhai_models import PromptRequest

from app.services.anurodhai_service import (
    get_order_status,
    generate_invoice,
    initiate_return,
    request_call,
    cancel_order,
    update_shipping,
    generate_description,
)

router = APIRouter(prefix="/anurodhai", tags=["AnurodhAI"])

@router.post("/order-status", response_model=OrderStatusResponse)
def order_status(request: OrderStatusRequest):
    return get_order_status(request)

@router.post("/generate-invoice", response_model=InvoiceResponse)
def generate_invoice_api(request: InvoiceRequest):
    return generate_invoice(request)

@router.post("/initiate-return", response_model=ReturnResponse)
def initiate_return_api(request: ReturnRequest):
    return initiate_return(request)

@router.post("/call-request", response_model=CallResponse)
def call_request_api(request: CallRequest):
    return request_call(request)

@router.post("/cancel-order", response_model=CancelOrderResponse)
def cancel_order_api(request: CancelOrderRequest):
    return cancel_order(request)

@router.post("/shipping-updates", response_model=ShippingUpdateResponse)
def shipping_updates(request: ShippingUpdateRequest):
    return update_shipping(request)

@router.post("/generate", response_model=dict)
async def generate_description_endpoint(data: PromptRequest):
    result = generate_description(data.prompt)
    return {"description": result}
