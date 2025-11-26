from django.contrib import admin
from .models import Perfil, Curso, Alumno, TokenIngresoCurso
from django.contrib.auth.models import User

admin.site.register(Perfil)
admin.site.register(Curso)
admin.site.register(Alumno)
admin.site.register(TokenIngresoCurso)

