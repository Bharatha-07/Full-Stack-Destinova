from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Destination
from .serializers import DestinationSerializer

# Create your views here.


@api_view(["GET", "POST"])
def destination_list_create(request):

    if request.method == "GET":
        destinations = Destination.objects.all()
        serializer = DestinationSerializer(destinations, many=True)
        return Response(serializer.data)

    if request.method == "POST":
        serializer = DestinationSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors)

@api_view(["GET", "PUT", "DELETE"])
def destionation_detail(request, id):

    try:
        destination = Destination.objects.get(id=id)
    except:
        return Response({"error": "NOT FOUND"})

    if request.method == "GET":
        serializer = DestinationSerializer(destination)
        return Response(serializer.data)

    if request.method == "PUT":
        serializer = DestinationSerializer(destination, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(serializer.errors)

    if request.method == "DELETE":
        destination.delete()
        return Response({"destination": "Deleted"})
