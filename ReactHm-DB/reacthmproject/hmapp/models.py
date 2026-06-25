from django.db import models

# Create your models here.


class Department(models.Model):
    dep_name = models.CharField(max_length=100)
    dep_description = models.TextField()

    def __str__(self):
        return self.dep_name


class Doctors(models.Model):
    GENDER_CHOICES = [
        ('male', 'Male'),
        ('female', 'Female'),
    ]
    DEPARTMENT=[
        ('Cardiology','Cardiology'),
        ('Neurology','Neurology'),
        ('Orthopedics','Orthopedics'),
        ('Gynecology & Obstetrics','Gynecology & Obstetrics'),
        ('General Medicine','General Medicine'),
        ('Surgery','Surgery'),
        ('Dermatology','Dermatology'),
        ('ENT','ENT'),
        ('Radiology','Radiology')
    ]
    
    firstname=models.CharField( max_length=50)
    lastname=models.CharField( max_length=50)
    gender=models.CharField(max_length=10,choices=GENDER_CHOICES)
    phone=models.CharField(max_length=10)
    email=models.EmailField()
    dob=models.DateField()
    adress=models.TextField()
    department=models.CharField(max_length=50,choices=DEPARTMENT)
    specialize=models.CharField(max_length=1000)
    qualification=models.CharField(max_length=200)
    image=models.ImageField(upload_to='doctorsimage')
    
    



class Patient(models.Model):
    name = models.CharField(max_length=100)
    age = models.CharField(max_length=3)
    phone = models.CharField(max_length=10)
    address = models.TextField()
    first_consult = models.DateField(auto_now_add=True)

    def __str__(self):
        return self.name


class Prescription(models.Model):
    patient = models.ForeignKey(Patient,on_delete=models.CASCADE)
    note = models.TextField()
    consult_date = models.DateField(auto_now_add=True)

    def __str__(self):
        return f"{self.patient.name} - {self.consult_date}"


class PrescriptionImage(models.Model):
    prescription = models.ForeignKey(Prescription,on_delete=models.CASCADE)
    image = models.ImageField(upload_to="prescriptions")


#  appoinment

class Appoinment(models.Model):
    patientname=models.CharField(max_length=100)
    patientphone=models.CharField(max_length=100)
    department=models.CharField(max_length=100)
    doctorName=models.CharField(max_length=100)
    time=models.CharField(max_length=100)
    date = models.CharField(max_length=20, null=True, blank=True)

    
# Medicine

from decimal import Decimal

class AddMedicineNew(models.Model):
    medname = models.CharField(max_length=100)
    medprice = models.DecimalField(max_digits=10, decimal_places=2,null=True,blank=True, default=Decimal('0.00'))
    medstock = models.IntegerField(default=0)
    medmanufacturer = models.CharField(max_length=100)
    medmfd = models.CharField(max_length=20, null=True, blank=True)
    medexp = models.CharField(max_length=20, null=True, blank=True)
    meddescription = models.TextField(blank=True)
    medbatchnumber = models.CharField(max_length=200)
    medimage = models.ImageField(upload_to='medicineImage/', null=True, blank=True)
    medupdateddate = models.DateField(auto_now_add=True)

    def __str__(self):
        return self.medname
   
class SalesHistory(models.Model):
    medicine = models.ForeignKey(AddMedicineNew, on_delete=models.CASCADE)
    quantity = models.IntegerField()
    price_per_units = models.DecimalField(max_digits=10, decimal_places=2, default=Decimal('0.00'))
    total_prices = models.DecimalField(max_digits=12, decimal_places=2,  default=Decimal('0.00'))
    sold_at = models.DateTimeField(auto_now_add=True)



# signup
from django.contrib.auth.models import User

class UserProfile(models.Model):
    ROLE_CHOICES = (
        ('doctor', 'Doctor'),
        ('pharmacy', 'Pharmacy Staff'),
        ('admin', 'Admin'),
    )
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    role = models.CharField(max_length=20, choices=ROLE_CHOICES)

    def __str__(self):
        return f"{self.user.username} - {self.role}"



