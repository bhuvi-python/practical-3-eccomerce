 

from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.db.models import Q
from .models import Product

@api_view(['GET'])
def search_products(request):
    query = request.GET.get('q', '')

    products = Product.objects.filter(
        Q(name__icontains=query) |
        Q(description__icontains=query) |
        Q(category__name__icontains=query)
    )[:20]

    data = [
        {
            "id": p.id,
            "name": p.name,
            "price": p.price,
            "category": p.category.name if p.category else None,
            "image": p.image.url if p.image else None
        }
        for p in products
    ]

    return Response(data)