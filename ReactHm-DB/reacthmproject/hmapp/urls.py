
from django.urls import path
from . import views

urlpatterns = [
  
  # Department
  
  path('DepartmentGet/',views.DepartmentGet,name='DepartmentGet'),
  path('DepartmentPost/',views.DepartmentPost,name='DepartmentPost'),
  path('Deletedepartment/<int:pk>',views.DepartmentDelete,name='Deletedepartment'),
  
  #Doctors
  
  path('DoctorsPost/',views.DoctorsPost,name='DoctorsPost'),
  path('DoctorsGet/',views.DoctorsGet,name='DoctorsGet'),
  path('Deletedoctor/<int:pk>',views.Deletedoctor,name='Deletedoctor'),
  
  #patient
  
  path('PatientPost/',views.PatiantPost,name='PatientPost'),
  path('PatientGet/',views.patient_search,name='PatientGet'),
  path('PatiantGetByID/<int:id>/',views.PatiantGetByID,name='PatiantGetByID'),  
  path('addprescripton/',views.addprescripton,name='addprescripton'),
  path('addprescriptionGet/<int:id>/',views.addprescriptionGet,name='addprescriptionGet'),
  
  # appoinment
  
  path('appoinmentPost',views.appoinmentPost,name='appoinmentPost'),
  path('appoinmentGet',views.appoinmentGet,name='appoinmenGet'),
  path("appoinmentDelete/<int:pk>",views.appoinmentDelete, name="appoinmentDelete"),
  
  # Medicine
  
  path('MedicineStockPost',views.MedicineStockPost,name='MedicineStockPost'),
  path('MedicineStockGet/',views.medicine_search,name='MedicineStockGet'),
  
  path('stockdecrement/',views.stockdecrement,name='stockdecrement'),
  path('sale_history/',views.sale_history,name='sale_history'),
  path('MedicineStockPut', views.update_medicine,name='MedicineStockPut'),
  
  # signup login 
  path('SignupView',views.SignupView,name='SignupView'),
  path('LoginView',views.LoginView,name='LoginView')
  
  
  
]