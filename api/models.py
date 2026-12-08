from django.db import models


class Photographer(models.Model):
    name = models.CharField(max_length=100)
    title = models.CharField(max_length=150, blank=True)
    bio = models.TextField()
    profile_image = models.ImageField(upload_to='photographer/', blank=True, null=True)
    location = models.CharField(max_length=100, default='Trichy, Tamil Nadu')
    email = models.EmailField(blank=True)
    phone = models.CharField(max_length=20, blank=True)
    instagram = models.URLField(blank=True)
    facebook = models.URLField(blank=True)

    class Meta:
        verbose_name = 'Photographer'
        verbose_name_plural = 'Photographer'

    def __str__(self):
        return self.name


class Service(models.Model):
    title = models.CharField(max_length=100)
    slug = models.SlugField(unique=True)
    description = models.TextField()
    icon = models.CharField(max_length=50, blank=True, help_text="Font Awesome icon class")
    price = models.CharField(max_length=100, blank=True)
    is_active = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)
    duration = models.CharField(max_length=100, blank=True, help_text="e.g. 2 hours, 1 day")

    class Meta:
        ordering = ['order', 'title']

    def __str__(self):
        return self.title


class Project(models.Model):
    CATEGORY_CHOICES = [
        ('wedding', 'Wedding'),
        ('portrait', 'Portrait'),
        ('travel', 'Travel'),
        ('nature', 'Nature'),
        ('event', 'Event'),
        ('cultural', 'Cultural'),
    ]

    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    description = models.TextField()
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES)
    cover_image = models.ImageField(upload_to='projects/')
    date = models.DateField()
    location = models.CharField(max_length=200, blank=True)
    is_featured = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['-date', 'title']

    def __str__(self):
        return self.title


class GalleryImage(models.Model):
    CATEGORY_CHOICES = [
        ('wedding', 'Wedding'),
        ('portrait', 'Portrait'),
        ('travel', 'Travel'),
        ('nature', 'Nature'),
        ('event', 'Event'),
        ('cultural', 'Cultural'),
    ]

    image = models.ImageField(upload_to='gallery/')
    caption = models.CharField(max_length=200, blank=True)
    project = models.ForeignKey(Project, on_delete=models.CASCADE, blank=True, null=True, related_name='gallery_images')
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='cultural')
    is_featured = models.BooleanField(default=False)
    upload_date = models.DateTimeField(auto_now_add=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order', '-upload_date']

    def __str__(self):
        return self.caption or f"Gallery image {self.id}"


class Testimonial(models.Model):
    name = models.CharField(max_length=100)
    text = models.TextField()
    location = models.CharField(max_length=100, blank=True)
    image = models.ImageField(upload_to='testimonials/', blank=True, null=True)
    rating = models.PositiveIntegerField(default=5, help_text="Rating out of 5")
    is_active = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order', 'name']

    def __str__(self):
        return self.name


class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=20, blank=True)
    subject = models.CharField(max_length=200)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"Message from {self.name}"


class SiteSettings(models.Model):
    """Global site configuration."""
    site_name = models.CharField(max_length=100, default='Memories Photography Trichy')
    tagline = models.TextField(blank=True)
    logo = models.ImageField(upload_to='site/', blank=True, null=True)
    favicon = models.ImageField(upload_to='site/', blank=True, null=True)
    primary_email = models.EmailField(blank=True)
    primary_phone = models.CharField(max_length=20, blank=True)
    address = models.TextField(blank=True)
    facebook = models.URLField(blank=True)
    instagram = models.URLField(blank=True)
    youtube = models.URLField(blank=True)

    class Meta:
        verbose_name = 'Site Settings'
        verbose_name_plural = 'Site Settings'

    def __str__(self):
        return self.site_name

    def save(self, *args, **kwargs):
        if not self.pk and SiteSettings.objects.exists():
            raise ValueError("Only one SiteSettings instance is allowed.")
        return super().save(*args, **kwargs)


class Post(models.Model):
    STATUS_CHOICES = [
        ('draft', 'Draft'),
        ('published', 'Published'),
    ]

    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    excerpt = models.TextField(max_length=300, help_text="Short summary for blog listings")
    content = models.TextField()
    author = models.ForeignKey(Photographer, on_delete=models.SET_NULL, null=True, blank=True, related_name='posts')
    featured_image = models.ImageField(upload_to='posts/', blank=True, null=True)
    published_date = models.DateTimeField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='draft')

    class Meta:
        ordering = ['-published_date']

    def __str__(self):
        return self.title
