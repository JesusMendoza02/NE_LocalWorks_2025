from django.db import models
import uuid
from django.contrib.auth.models import User
from django.db.models.signals import post_save
from django.dispatch import receiver

# --- 1. MODELO DE PERFIL DE USUARIO ---
# Extiende el User de Django para añadir tipo, teléfono y servicio

class Profile(models.Model):
    USER_TYPE_CHOICES = (
        ('client', 'Cliente'),
        ('professional', 'Profesional'),
    )
    
    # Vincula el perfil con el modelo User de Django
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    
    # Campos del TypeScript 'User'
    user_type = models.CharField(max_length=20, choices=USER_TYPE_CHOICES, default='client')
    phone = models.CharField(max_length=20, blank=True, null=True)
    service_type = models.CharField(max_length=100, blank=True, null=True) # Solo para 'professional'

    def __str__(self):
        return f"{self.user.username} - {self.get_user_type_display()}"

# Esta función crea un Perfil automáticamente cada vez que se crea un User
@receiver(post_save, sender=User)
def create_user_profile(sender, instance, created, **kwargs):
    if created:
        Profile.objects.create(user=instance)

@receiver(post_save, sender=User)
def save_user_profile(sender, instance, **kwargs):
    instance.profile.save()


# --- 2. MODELO DE SOLICITUD DE SERVICIO ---
# Basado en la interfaz 'Request'

class Request(models.Model):
    STATUS_CHOICES = (
        ('open', 'Abierta'),
        ('in-progress', 'En Progreso'),
        ('completed', 'Completada'),
    )
    
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    client = models.ForeignKey(
        User, 
        on_delete=models.CASCADE, 
        related_name='requests',
        limit_choices_to={'profile__user_type': 'client'} # Solo los clientes pueden crear solicitudes
    )
    title = models.CharField(max_length=255)
    description = models.TextField()
    category = models.CharField(max_length=100)
    location = models.CharField(max_length=255)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='open')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Solicitud '{self.title}' de {self.client.username}"

# Modelo para manejar el campo 'images' de la solicitud
class RequestImage(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    request = models.ForeignKey(Request, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='request_images/') # Sube las imágenes a /media/request_images/

    def __str__(self):
        return f"Imagen para {self.request.title}"


# --- 3. MODELO DE COTIZACIÓN ---
# Basado en la interfaz 'Quote'

class Quote(models.Model):
    STATUS_CHOICES = (
        ('pending', 'Pendiente'),
        ('accepted', 'Aceptada'),
        ('rejected', 'Rechazada'),
    )

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    request = models.ForeignKey(Request, on_delete=models.CASCADE, related_name='quotes')
    professional = models.ForeignKey(
        User, 
        on_delete=models.CASCADE, 
        related_name='quotes',
        limit_choices_to={'profile__user_type': 'professional'} # Solo los profesionales pueden cotizar
    )
    price = models.DecimalField(max_digits=10, decimal_places=2)
    message = models.TextField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Cotización de {self.professional.username} para '{self.request.title}'"


# --- 4. MODELO DE TRABAJO ---
# Basado en la interfaz 'Job'

class Job(models.Model):
    STATUS_CHOICES = (
        ('pending', 'Pendiente'),
        ('in-progress', 'En Progreso'),
        ('completed', 'Completado'),
    )

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    # Un Job se crea a partir de una Cotización aceptada.
    # Usamos OneToOneField para asegurar que solo haya un Job por Cotización.
    quote = models.OneToOneField(Quote, on_delete=models.CASCADE, related_name='job')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    start_date = models.DateTimeField(null=True, blank=True)
    completion_date = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return f"Trabajo: {self.quote.request.title}"

    # Propiedades para acceder fácilmente a los participantes (como en tu TS)
    @property
    def title(self):
        return self.quote.request.title
    
    @property
    def client(self):
        return self.quote.request.client

    @property
    def professional(self):
        return self.quote.professional


# --- 5. MODELO DE MENSAJE ---
# Basado en la interfaz 'Message'

class Message(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    job = models.ForeignKey(Job, on_delete=models.CASCADE, related_name='messages')
    sender = models.ForeignKey(User, on_delete=models.CASCADE, related_name='sent_messages')
    content = models.TextField()
    timestamp = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Mensaje de {self.sender.username} en {self.job.title}"