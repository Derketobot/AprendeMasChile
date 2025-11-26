from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.http import HttpResponse
from .models import Perfil, Curso, Alumno, TokenIngresoCurso
import qrcode
import io
import base64
from django.db import transaction


# ------------------------------------------
# LOGIN
# ------------------------------------------
def login_view(request):
    if request.method == "POST":
        username = request.POST.get("username")
        password = request.POST.get("password")
        usuario = authenticate(request, username=username, password=password)

        if usuario:
            login(request, usuario)

            rol = getattr(usuario.perfil, "rol", None)

            if rol == "profesor":
                return redirect("profesor")
            elif rol == "apoderado":
                return redirect("apoderado")
            elif rol == "alumno":
                return redirect("alumno")

            return redirect("login")

        return render(request, "cuentas/login.html", {"error": "Credenciales incorrectas"})

    return render(request, "cuentas/login.html")


# ------------------------------------------
# REGISTRO
# ------------------------------------------
def registro_view(request):
    if request.method == "POST":
        username = request.POST.get("username")
        email = request.POST.get("email")
        password = request.POST.get("password")
        rol = request.POST.get("rol")

        if User.objects.filter(username=username).exists():
            return render(request, "cuentas/registro.html", {"error": "Usuario ya existe"})

        usuario = User.objects.create_user(username=username, email=email, password=password)
        usuario.perfil.rol = rol
        usuario.perfil.save()

        return redirect("login")

    return render(request, "cuentas/registro.html")


# ------------------------------------------
# DASHBOARD PROFESOR
# ------------------------------------------
def vista_profesor(request):
    cursos = Curso.objects.all()

    # 🧩 Corrección importante para que los nombres aparezcan
    perfil = getattr(request.user, "perfil", None)

    nombre = ""
    apellido = ""

    # Si el perfil tiene nombre y apellido
    if perfil and hasattr(perfil, "nombre") and hasattr(perfil, "apellido"):
        nombre = perfil.nombre
        apellido = perfil.apellido
    else:
        # Si no, usar los del User
        nombre = request.user.first_name or ""
        apellido = request.user.last_name or ""

    return render(request, "cuentas/profesor.html", {
        "cursos": cursos,
        "nombre_usuario": nombre,
        "apellido_usuario": apellido,
    })


# ------------------------------------------
# GENERAR QR
# ------------------------------------------
def generar_token_y_qr(request, curso_slug):
    curso = get_object_or_404(Curso, slug=curso_slug)

    if request.method == "POST":
        token_obj = TokenIngresoCurso.objects.create(curso=curso)
        token = str(token_obj.token)

        url = request.build_absolute_uri(f"/qr_ingreso/{curso.slug}/?token={token}")

        img = qrcode.make(url)
        buffer = io.BytesIO()
        img.save(buffer, format="PNG")
        img_b64 = base64.b64encode(buffer.getvalue()).decode()

        return render(request, "cuentas/qr_generado.html", {
            "img_b64": img_b64,
            "url": url,
            "curso": curso,
            "token": token
        })

    return render(request, "cuentas/generar_qr.html", {"curso": curso})


# ------------------------------------------
# INGRESO POR QR (AUTOREGISTRO ALUMNO)
# ------------------------------------------
@transaction.atomic
def qr_ingreso(request, curso_slug):
    token = request.GET.get("token")
    curso = get_object_or_404(Curso, slug=curso_slug)

    if not token:
        return render(request, "cuentas/qr_error.html", {"error": "Token no provisto."})

    try:
        tok_obj = TokenIngresoCurso.objects.get(token=token, curso=curso)
    except TokenIngresoCurso.DoesNotExist:
        return render(request, "cuentas/qr_error.html", {"error": "Token inválido."})

    if not tok_obj.is_valido():
        return render(request, "cuentas/qr_error.html", {"error": "Token expirado o inactivo."})

    base = f"alumno_{curso.slug}"
    i = 1
    while True:
        username = f"{base}_{i:03d}"
        if not User.objects.filter(username=username).exists():
            break
        i += 1

    password = User.objects.make_random_password()
    usuario = User.objects.create_user(username=username, password=password)

    usuario.perfil.rol = "alumno"
    usuario.perfil.save()

    Alumno.objects.create(usuario=usuario, curso=curso)

    usuario = authenticate(request, username=username, password=password)

    if usuario:
        login(request, usuario)
        return redirect("alumno")

    return render(request, "cuentas/qr_error.html", {"error": "No fue posible iniciar sesión automáticamente."})


# ------------------------------------------
# VISTAS ROLES
# ------------------------------------------
def vista_alumno(request):
    alumno = getattr(request.user, "alumno", None)
    return render(request, "cuentas/alumno.html", {"alumno": alumno})


def vista_apoderado(request):
    return render(request, "cuentas/apoderado.html")


def acceso_qr(request):
    return render(request, "cuentas/acceso_qr.html")


# ------------------------------------------
# LOGOUT
# ------------------------------------------
def logout_view(request):
    logout(request)
    return redirect("login")




