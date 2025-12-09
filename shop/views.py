import requests
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
import requests
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny, IsAuthenticated
from django.contrib.auth.models import User

from .models import Order, OrderItem
from .serializers import RegisterSerializer, OrderSerializer


DUMMYJSON_URL = "https://dummyjson.com/products"


@api_view(["GET"])
def product_list(request):
    """
    Get products from DummyJSON public API and return to frontend.
    """
    try:
        res = requests.get(DUMMYJSON_URL, timeout=5)
        res.raise_for_status()

        data = res.json()
        products = data["products"]  # DummyJSON wraps data in "products" key

        formatted = []
        for p in products:
            formatted.append({
                "id": p["id"],
                "title": p["title"],
                "price": p["price"],
                "description": p["description"],
                "category": p["category"],
                "image": p["thumbnail"],  # main image field
                "rating": p["rating"],
            })

        return Response(formatted, status=status.HTTP_200_OK)

    except Exception as e:
        return Response(
            {"error": "Public API failed", "details": str(e)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )
@api_view(["POST"])
@permission_classes([AllowAny])
def register(request):
    serializer = RegisterSerializer(request.data)
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({"message": "User created"}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def create_order(request):
    """
    Body expects:
    {
      "name": "...",
      "email": "...",
      "address_line": "...",
      "city": "...",
      "pincode": "...",
      "total": 123.45,
      "items": [
        {"id": 1, "title": "...", "price": 100, "quantity": 2, "image": "http.."},
        ...
      ]
    }
    """
    data = request.data

    try:
        items_data = data.get("items", [])
        if not items_data:
            return Response({"error": "No items"}, status=status.HTTP_400_BAD_REQUEST)

        order = Order.objects.create(
            user=request.user,
            name=data.get("name", ""),
            email=data.get("email", ""),
            address_line=data.get("address_line", ""),
            city=data.get("city", ""),
            pincode=data.get("pincode", ""),
            total_amount=data.get("total", 0),
        )

        for item in items_data:
            OrderItem.objects.create(
                order=order,
                product_id=item.get("id"),
                title=item.get("title", ""),
                price=item.get("price", 0),
                quantity=item.get("quantity", 1),
                image=item.get("image", ""),
            )

        serializer = OrderSerializer(order)
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    except Exception as e:
        return Response(
            {"error": "Failed to create order", "details": str(e)},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR,
        )
@api_view(["GET"])
@permission_classes([IsAuthenticated])
def my_orders(request):
    orders = Order.objects.filter(user=request.user).order_by("-created_at")
    serializer = OrderSerializer(orders, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)
