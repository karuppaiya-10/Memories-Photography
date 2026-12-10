from rest_framework import serializers
from .models import Photographer, Service, Project, GalleryImage, Testimonial, ContactMessage, SiteSettings, Post


class PhotographerSerializer(serializers.ModelSerializer):
    profile_image = serializers.SerializerMethodField()

    class Meta:
        model = Photographer
        fields = ['id', 'name', 'title', 'bio', 'profile_image', 'location',
                  'email', 'phone', 'instagram', 'facebook']

    def get_profile_image(self, obj):
        if obj.profile_image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.profile_image.url)
            return obj.profile_image.url
        return None


class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = ['id', 'title', 'slug', 'description', 'icon', 'price',
                  'is_active', 'order', 'duration']


class ProjectListSerializer(serializers.ModelSerializer):
    cover_image = serializers.SerializerMethodField()
    image_count = serializers.SerializerMethodField()

    class Meta:
        model = Project
        fields = ['id', 'title', 'slug', 'description', 'category', 'cover_image',
                  'date', 'location', 'is_featured', 'order', 'image_count']

    def get_cover_image(self, obj):
        if obj.cover_image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.cover_image.url)
            return obj.cover_image.url
        return None

    def get_image_count(self, obj):
        return obj.gallery_images.count()


class ProjectDetailSerializer(serializers.ModelSerializer):
    cover_image = serializers.ImageField(required=False, allow_null=True)
    gallery_images = serializers.SerializerMethodField()

    class Meta:
        model = Project
        fields = ['id', 'title', 'slug', 'description', 'category', 'cover_image',
                  'date', 'location', 'is_featured', 'order', 'gallery_images']

    def to_representation(self, obj):
        ret = super().to_representation(obj)
        if obj.cover_image:
            request = self.context.get('request')
            if request:
                ret['cover_image'] = request.build_absolute_uri(obj.cover_image.url)
            else:
                ret['cover_image'] = obj.cover_image.url
        return ret

    def get_gallery_images(self, obj):
        request = self.context.get('request')
        images = obj.gallery_images.all()
        return [
            request.build_absolute_uri(img.image.url) if request else img.image.url
            for img in images
        ]


class GalleryImageSerializer(serializers.ModelSerializer):
    image = serializers.ImageField(required=False, allow_null=True)

    class Meta:
        model = GalleryImage
        fields = ['id', 'image', 'caption', 'project', 'category',
                  'is_featured', 'upload_date', 'order']

    def to_representation(self, obj):
        ret = super().to_representation(obj)
        if obj.image:
            request = self.context.get('request')
            if request:
                ret['image'] = request.build_absolute_uri(obj.image.url)
            else:
                ret['image'] = obj.image.url
        return ret


class GalleryCategorySerializer(serializers.Serializer):
    category = serializers.CharField()
    count = serializers.IntegerField()


class TestimonialSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()

    class Meta:
        model = Testimonial
        fields = ['id', 'name', 'text', 'location', 'image', 'rating', 'is_active', 'order']

    def get_image(self, obj):
        if obj.image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image.url)
            return obj.image.url
        return None


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ['id', 'name', 'email', 'phone', 'subject', 'message',
                  'created_at', 'is_read']
        read_only_fields = ['created_at', 'is_read']


class SiteSettingsSerializer(serializers.ModelSerializer):
    logo = serializers.SerializerMethodField()
    favicon = serializers.SerializerMethodField()

    class Meta:
        model = SiteSettings
        fields = ['id', 'site_name', 'tagline', 'logo', 'favicon',
                  'primary_email', 'primary_phone', 'address',
                  'facebook', 'instagram', 'youtube']

    def get_logo(self, obj):
        if obj.logo:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.logo.url)
            return obj.logo.url
        return None

    def get_favicon(self, obj):
        if obj.favicon:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.favicon.url)
            return obj.favicon.url
        return None


class PostSerializer(serializers.ModelSerializer):
    featured_image = serializers.SerializerMethodField()
    author_name = serializers.SerializerMethodField()

    class Meta:
        model = Post
        fields = ['id', 'title', 'slug', 'excerpt', 'content', 'author',
                  'author_name', 'featured_image', 'published_date',
                  'created_at', 'updated_at', 'status']

    def get_featured_image(self, obj):
        if obj.featured_image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.featured_image.url)
            return obj.featured_image.url
        return None

    def get_author_name(self, obj):
        if obj.author:
            return obj.author.name
        return None
