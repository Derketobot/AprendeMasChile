from django.urls import path
from . import views
from .views import logout_view

urlpatterns = [
    path('login/', views.login_view, name="login"),
    path('registro/', views.registro_view, name="registro"),
    path('profesor/', views.vista_profesor, name="profesor"),
    path('profesor/curso/<slug:curso_slug>/generar_qr/', views.generar_token_y_qr, name="generar_qr"),
    path('qr_ingreso/<slug:curso_slug>/', views.qr_ingreso, name="qr_ingreso"),
    path('alumno/', views.vista_alumno, name="alumno"),
    path('apoderado/', views.vista_apoderado, name="apoderado"),
    path('', views.login_view),
    path("qr/", views.acceso_qr, name="acceso_qr"),
     path('logout/', logout_view, name='logout'),
]

