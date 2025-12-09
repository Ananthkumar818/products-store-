from django.urls import path
from .views import product_list, create_order, my_orders, register


urlpatterns = [
    path("products/", product_list, name="product-list"),
    path("orders/", create_order, name="order-create"),      # POST
    path("orders/my/", my_orders, name="order-my"),          # GET
    path("auth/register/", register, name="user-register"), 
]

