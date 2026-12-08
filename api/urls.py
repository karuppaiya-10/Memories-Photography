from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    AdminPhotographerViewSet, AdminServiceViewSet, AdminProjectViewSet,
    AdminGalleryImageViewSet, AdminTestimonialViewSet, AdminContactMessageViewSet,
    AdminSiteSettingsViewSet, PublicProjectViewSet, PublicGalleryViewSet,
    home_data, gallery_categories, submit_contact, admin_login, admin_stats,
    PublicServiceListView, PublicTestimonialListView, PublicSiteSettingsView,
    PublicPhotographerView, PublicPostViewSet
)


router = DefaultRouter()
router.register(r'admin/photographer', AdminPhotographerViewSet, basename='admin-photographer')
router.register(r'admin/services', AdminServiceViewSet, basename='admin-service')
router.register(r'admin/projects', AdminProjectViewSet, basename='admin-project')
router.register(r'admin/gallery', AdminGalleryImageViewSet, basename='admin-galleryimage')
router.register(r'admin/testimonials', AdminTestimonialViewSet, basename='admin-testimonial')
router.register(r'admin/messages', AdminContactMessageViewSet, basename='admin-contactmessage')
router.register(r'admin/settings', AdminSiteSettingsViewSet, basename='admin-sitesettings')

router.register(r'projects', PublicProjectViewSet, basename='public-project')
router.register(r'gallery', PublicGalleryViewSet, basename='public-galleryimage')
router.register(r'posts', PublicPostViewSet, basename='public-post')

urlpatterns = [
    path('', include(router.urls)),
    path('home/', home_data, name='home-data'),
    path('gallery-categories/', gallery_categories, name='gallery-categories'),
    path('contact/', submit_contact, name='submit-contact'),
    path('photographer/', PublicPhotographerView.as_view(), name='photographer'),
    path('site-settings/', PublicSiteSettingsView.as_view(), name='site-settings'),
    path('services-list/', PublicServiceListView.as_view(), name='services-list'),
    path('testimonials-list/', PublicTestimonialListView.as_view(), name='testimonials-list'),
    path('admin/login-token/', admin_login, name='admin-login'),
    path('admin/stats/', admin_stats, name='admin-stats'),
]
