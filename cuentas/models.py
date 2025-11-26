from django.db import models
from django.contrib.auth.models import User
import uuid
from django.utils import timezone
from datetime import timedelta

class Perfil(models.Model):
    ROLES = (
        ('profesor', 'Profesor'),
        ('apoderado', 'Apoderado'),
        ('alumno', 'Alumno'),
    )
    usuario = models.OneToOneField(User, on_delete=models.CASCADE, related_name="perfil")
    rol = models.CharField(max_length=20, choices=ROLES)

    def __str__(self):
        return f"{self.usuario.username} - {self.rol}"

class Curso(models.Model):
    nombre = models.CharField(max_length=100)      # Ej: "3B"
    slug = models.SlugField(max_length=100, unique=True)

    def __str__(self):
        return self.nombre

class Alumno(models.Model):
    usuario = models.OneToOneField(User, on_delete=models.CASCADE, related_name="alumno")
    curso = models.ForeignKey(Curso, on_delete=models.SET_NULL, null=True, blank=True)

    def __str__(self):
        return f"{self.usuario.username} ({self.curso})"

class TokenIngresoCurso(models.Model):
    curso = models.ForeignKey(Curso, on_delete=models.CASCADE, related_name="tokens")
    token = models.CharField(max_length=64, unique=True, default=uuid.uuid4)
    creado = models.DateTimeField(auto_now_add=True)
    valido_horas = models.PositiveIntegerField(default=24)  # cuánto dura en horas
    activo = models.BooleanField(default=True)

    def is_valido(self):
        if not self.activo:
            return False
        expiracion = self.creado + timedelta(hours=self.valido_horas)
        return timezone.now() <= expiracion

    def __str__(self):
        return f"{self.curso.slug} - {self.token[:8]}"


