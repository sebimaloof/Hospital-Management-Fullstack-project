from rest_framework import serializers
from .models import (
    Department,
    Doctors,
    Patient,
    Prescription,
    PrescriptionImage,
    Appoinment,
    AddMedicineNew,
    UserProfile
)

class SerializerDepartment(serializers.ModelSerializer):
    class Meta:
        model = Department
        fields = '__all__'


class DoctorsSerializer(serializers.ModelSerializer):
    class Meta:
        model = Doctors
        fields = '__all__'


class PatientSerializer(serializers.ModelSerializer):
    class Meta:
        model = Patient
        fields = '__all__'



class PrescriptionImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = PrescriptionImage
        fields = ['id', 'image']


class PrescriptionSerializer(serializers.ModelSerializer):
    images = PrescriptionImageSerializer(
        source='prescriptionimage_set',
        many=True,
        read_only=True
    )

    class Meta:
        model = Prescription
        fields = '__all__'

class appoinmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Appoinment
        fields = '__all__'


class MEdicineSerializer(serializers.ModelSerializer):
    class Meta:
        model = AddMedicineNew
        fields = '__all__'


class SignupSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserProfile
        fields = '__all__'