from django.contrib import admin
from .models import (
    Photographer, Service, Project, GalleryImage,
    Testimonial, ContactMessage, SiteSettings, Post
)


@admin.register(Photographer)
class PhotographerAdmin(admin.ModelAdmin):
    list_display = ('name', 'title', 'location')
    list_per_page = 20


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ('title', 'price', 'is_active', 'order')
    list_editable = ('is_active', 'order')
    prepopulated_fields = {'slug': ('title',)}
    list_per_page = 20


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'date', 'is_featured')
    list_filter = ('category', 'is_featured')
    prepopulated_fields = {'slug': ('title',)}
    list_per_page = 20


@admin.register(GalleryImage)
class GalleryImageAdmin(admin.ModelAdmin):
    list_display = ('caption', 'project', 'category', 'is_featured', 'upload_date')
    list_filter = ('category', 'is_featured', 'project')
    list_per_page = 20


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ('name', 'rating', 'is_active', 'order')
    list_editable = ('is_active', 'order')
    list_per_page = 20


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'subject', 'created_at', 'is_read')
    list_filter = ('is_read', 'created_at')
    list_editable = ('is_read',)
    readonly_fields = ('name', 'email', 'phone', 'subject', 'message', 'created_at')
    list_per_page = 20


@admin.register(SiteSettings)
class SiteSettingsAdmin(admin.ModelAdmin):
    list_display = ('site_name', 'primary_email', 'primary_phone')


@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    list_display = ('title', 'status', 'published_date')
    list_filter = ('status', 'published_date')
    prepopulated_fields = {'slug': ('title',)}
    list_per_page = 20
