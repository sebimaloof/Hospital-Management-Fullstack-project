from django.shortcuts import render

from rest_framework.response import Response
from rest_framework.decorators import api_view
from rest_framework.authtoken.models import Token
from rest_framework import status
from decimal import Decimal
from .models import Department,Doctors,Prescription,Patient,PrescriptionImage,Appoinment,UserProfile,AddMedicineNew,SalesHistory
from .serializers import SerializerDepartment,DoctorsSerializer,PatientSerializer,PrescriptionSerializer,appoinmentSerializer,MEdicineSerializer,SignupSerializer
from django.db.models import Q

# Create your views here.



# / sigup 

from django.contrib.auth.models import User
from .models import UserProfile

@api_view(['POST'])
def SignupView(request):
    username = request.data.get('username')
    password = request.data.get('password')
    role = request.data.get('role')

    if not username or not password or not role:
        return Response({"error": "All fields required"}, status=400)

    user = User.objects.create_user(username=username, password=password)
    UserProfile.objects.create(user=user, role=role)
    token = Token.objects.create(user=user)

    return Response({
        "token": token.key,
       "user": {
            "id": user.id,
            "username": user.username,
            "role": role
        }
    })
    

from django.contrib.auth import authenticate

@api_view(['POST'])
def LoginView(request):
    username = request.data.get('username')
    password = request.data.get('password')

    user = authenticate(username=username, password=password)
    if not user:
        return Response({"error": "Invalid credentials"}, status=400)

    role = user.userprofile.role  
    token, _ = Token.objects.get_or_create(user=user)

    return Response({
        "token": token.key,
        "user": {
            "id": user.id,
            "username": user.username,
            "role": role
        }
    })




@api_view(['POST'])
def DepartmentPost(request):
    ob=SerializerDepartment(data=request.data)
    if ob.is_valid():
        ob.save()
        return Response(ob.data,status.HTTP_201_CREATED)
    return Response(ob.errors,status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
def DepartmentGet(request):
    department=Department.objects.all()
    serialzers=SerializerDepartment(department, many=True)
    return Response(serialzers.data)


@api_view(['DELETE'])
def DepartmentDelete(request,pk):
    try:
        dep_delete=Department.objects.get(pk=pk)
        dep_delete.delete()
        return Response(status=status.HTTP_200_OK)
    except:
        return Response(status=status.HTTP_500_INTERNAL_SERVER_ERROR)



@api_view(['POST'])
def DoctorsPost(request):
   
    Doc_serializers=DoctorsSerializer(data=request.data)
    if Doc_serializers.is_valid():
        Doc_serializers.save()
        return Response(Doc_serializers.data,status.HTTP_201_CREATED)
    
    return Response(Doc_serializers.errors,status=status.HTTP_400_BAD_REQUEST)



@api_view(['GET'])
def DoctorsGet(request):
    
    query = request.GET.get('q', '')

    patients = Doctors.objects.filter(
        Q(firstname__icontains=query) | Q(lastname__icontains=query)| Q(department__icontains=query)
    )

    serializer = DoctorsSerializer(patients, many=True)

    return Response(serializer.data)

# 
@api_view(['DELETE'])
def Deletedoctor(request, pk):
    try:
        delete_doc = Doctors.objects.get(pk=pk)
        delete_doc.delete()
        return Response( status=status.HTTP_200_OK)
    
    except :
        return Response(status=status.HTTP_500_INTERNAL_SERVER_ERROR)
    
    
    
    
    


@api_view(['POST'])
def PatiantPost(request):
   
    Patient_serializers=PatientSerializer(data=request.data)
    if Patient_serializers.is_valid():
        Patient_serializers.save()
        return Response(Patient_serializers.data,status.HTTP_201_CREATED)
    
    return Response(Patient_serializers.errors,status=status.HTTP_400_BAD_REQUEST)



@api_view(['GET'])
def PatiantGetByID(request,id):
    patients = Patient.objects.get(id=id)  
    patient_ID = PatientSerializer(patients)
    return Response(patient_ID.data)

# paitient get by search

 
@api_view(['GET'])
def patient_search(request):
   
    query = request.GET.get('q', '')

    patients = Patient.objects.filter(
        Q(name__icontains=query) | Q(phone__icontains=query)
    )

    serializer = PatientSerializer(patients, many=True)
    
    return Response(serializer.data)

 
@api_view(['POST'])
def addprescripton(request):
    prescription=PrescriptionSerializer(data=request.data)
    if prescription.is_valid():
        prescription = prescription.save()
        image = request.FILES.get('image')

        if image:
            PrescriptionImage.objects.create(
                prescription=prescription,
                image=image
            )
        
        return Response(PrescriptionSerializer(prescription).data,status.HTTP_201_CREATED)
    return Response(prescription.errors,status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
def addprescriptionGet(request, id):
    prescrip = Prescription.objects.filter(patient_id=id)
    serializer = PrescriptionSerializer(prescrip, many=True)
    return Response(serializer.data)

#  Appoinment section

@api_view(['POST'])
def appoinmentPost(request):
    appoin=appoinmentSerializer(data=request.data)
    
    if appoin.is_valid():
        appoin.save()
        
        return Response(appoin.data,status.HTTP_201_CREATED)
    return Response(appoin.errors,status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
def appoinmentGet(request):
    
    appo=Appoinment.objects.all()
    seria=appoinmentSerializer(appo,many=True)
    return Response(seria.data)


@api_view(['DELETE'])
def appoinmentDelete(request,pk):
    try:
        dep_delete=Appoinment.objects.get(pk=pk)
        dep_delete.delete()
        return Response(status=status.HTTP_200_OK)
    except:
        return Response(status=status.HTTP_500_INTERNAL_SERVER_ERROR)


# Medicine part

@api_view(['POST'])
def MedicineStockPost(request):
    medicine=MEdicineSerializer(data=request.data)
    
    if medicine.is_valid():
        medicine.save()
        return Response(medicine.data,status.HTTP_201_CREATED)
    
    return Response(medicine.errors,status=status.HTTP_400_BAD_REQUEST)



# update quantity after sale

from rest_framework.decorators import api_view
from rest_framework.response import Response
from decimal import Decimal, InvalidOperation
from .models import AddMedicineNew

@api_view(['GET'])
def medicine_search(request):
   
    query = request.GET.get('q', '')

    patients = AddMedicineNew.objects.filter(
        Q(medname__icontains=query) | Q(medmanufacturer__icontains=query)
    )

    serializer = MEdicineSerializer(patients, many=True)
 
    return Response(serializer.data)

# 

@api_view(["POST"])
def stockdecrement(request):

    medicine_id = request.data.get("medicine_id")
    quantity = request.data.get("quantity")

    # Validate integers
    try:
        medicine_id = int(medicine_id)
        quantity = int(quantity)
    except (ValueError, TypeError):
        return Response(
            {"error": "medicine_id and quantity must be integers"},
            status=400
        )

    #Fetch medicine
    try:
        medicine = AddMedicineNew.objects.get(id=medicine_id)
        print("RAW REQUEST medicine:", medicine)
    except AddMedicineNew.DoesNotExist:
        return Response({"error": "Medicine not found"}, status=404)

   

    #Validate stock
    try:
        stock = int(medicine.medstock)
    except (ValueError, TypeError):
        return Response({"error": "Invalid stock value in database"}, status=500)

    if stock < quantity:
        return Response({"error": "Insufficient stock"}, status=400)

    # Update stock 
    medicine.medstock = stock - quantity
    medicine.save()

    # Safe Decimal handling
    try:
        price = Decimal(medicine.medprice)
        qty_decimal = Decimal(quantity)
        total_price = price * qty_decimal
    except (InvalidOperation, TypeError):
        return Response(
            {"error": "Invalid decimal value in medicine data"},
            status=500
        )

    SalesHistory.objects.create( medicine=medicine, quantity=qty_decimal, price_per_units=price, total_prices=total_price)

    return Response({
        "updated_stock": medicine.medstock,
        "price_per_unit": str(price),
        "total_price": str(total_price),
    })
    
    
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import AddMedicineNew

@api_view(["PUT"])
def update_medicine(request):
    
    med_id = request.data.get("id")
    if not med_id:
        return Response({"error": "Medicine ID is required"}, status=400)

    # Fetch medicine
    try:
        medicine = AddMedicineNew.objects.get(id=med_id)
    except AddMedicineNew.DoesNotExist:
        return Response({"error": "Medicine not found"}, status=404)

    # Update fields
    try:
        medicine.medprice = request.data.get("medprice", medicine.medprice)
        medicine.medstock = request.data.get("medstock", medicine.medstock)
        medicine.medmanufacturer = request.data.get("medmanufacturer", medicine.medmanufacturer)
        medicine.medmfd = request.data.get("medmfd", medicine.medmfd)
        medicine.medexp = request.data.get("medexp", medicine.medexp)
        medicine.meddescription = request.data.get("meddescription", medicine.meddescription)
        medicine.medbatchnumber = request.data.get("medbatchnumber", medicine.medbatchnumber)

        medicine.save()

        return Response({
            "message": "Medicine updated successfully",
            "medicine": {
                "id": medicine.id,
                "medname": medicine.medname,
                "medprice": str(medicine.medprice),
                "medstock": medicine.medstock,
                "medmanufacturer": medicine.medmanufacturer,
                "medmfd": str(medicine.medmfd),
                "medexp": str(medicine.medexp),
                "meddescription": medicine.meddescription,
                "medbatchnumber": medicine.medbatchnumber
            }
        }, status=200)

    except Exception as e:
        return Response({"error": str(e)}, status=500)



@api_view(["GET"])
def sale_history(request):
    sales = SalesHistory.objects.all().order_by('-sold_at')
    data = []
    for sale in sales:
        data.append({
            "id": sale.id,
            "medicine_name": sale.medicine.medname,
            "quantity": sale.quantity,
            "price_per_unit": sale.price_per_units,  
            "total_price": sale.total_prices,
            "sold_at": sale.sold_at
        })
    return Response(data)

@api_view(['GET'])
def hospital_dashboard(request):
    user_role = request.user.userprofile.role 

    if user_role == 'doctor':
        return Response({"message": "Show patients and appointments"})
    elif user_role == 'pharmacy':
        return Response({"message": "Show pharmacy module only"})
    elif user_role == 'admin':
        return Response({"message": "Show everything"})
    else:
        return Response({"error": "Unauthorized"}, status=403)
