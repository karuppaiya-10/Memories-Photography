from rest_framework import viewsets, permissions, status, generics
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.response import Response
from django.contrib.auth import authenticate
from rest_framework.authtoken.models import Token
from django.db.models import Count
from .models import (
    Photographer, Service, Project, GalleryImage,
    Testimonial, ContactMessage, SiteSettings, Post
)
from .serializers import (
    PhotographerSerializer, ServiceSerializer, ProjectListSerializer,
    ProjectDetailSerializer, GalleryImageSerializer, TestimonialSerializer,
    ContactMessageSerializer, SiteSettingsSerializer, PostSerializer
)


def get_site_settings():
    try:
        return SiteSettings.objects.first()
    except SiteSettings.DoesNotExist:
        return None


@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def home_data(request):
    """Aggregated data for the home page."""
    site = get_site_settings()
    try:
        photographer = Photographer.objects.first()
    except Photographer.DoesNotExist:
        photographer = None
    services = Service.objects.filter(is_active=True).order_by('order')[:6]
    featured_projects = Project.objects.filter(is_featured=True)[:6]
    try:
        featured_gallery = GalleryImage.objects.filter(is_featured=True)[:8]
    except GalleryImage.DoesNotExist:
        featured_gallery = GalleryImage.objects.all()[:8]
    testimonials = Testimonial.objects.filter(is_active=True).order_by('order')[:6]

    context = {'request': request}

    return Response({
        'site': SiteSettingsSerializer(site, context=context).data if site else None,
        'photographer': PhotographerSerializer(photographer, context=context).data if photographer else None,
        'services': ServiceSerializer(services, many=True, context=context).data,
        'featured_projects': ProjectListSerializer(featured_projects, many=True, context=context).data,
        'featured_gallery': GalleryImageSerializer(featured_gallery, many=True, context=context).data,
        'testimonials': TestimonialSerializer(testimonials, many=True, context=context).data,
    })


@api_view(['GET'])
@permission_classes([permissions.AllowAny])
def gallery_categories(request):
    """Return distinct categories and counts for gallery filtering."""
    categories = GalleryImage.objects.values('category').annotate(count=Count('category')).order_by('category')
    return Response(list(categories))


@api_view(['POST'])
@permission_classes([permissions.AllowAny])
def submit_contact(request):
    """Submit a contact form message."""
    serializer = ContactMessageSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({'message': 'Message sent successfully.'}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# Admin API Views
class AdminPhotographerViewSet(viewsets.ModelViewSet):
    queryset = Photographer.objects.all()
    serializer_class = PhotographerSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Photographer.objects.all()[:1] if not self.action == 'list' else Photographer.objects.all()


class AdminServiceViewSet(viewsets.ModelViewSet):
    queryset = Service.objects.all()
    serializer_class = ServiceSerializer
    permission_classes = [permissions.IsAuthenticated]


class AdminProjectViewSet(viewsets.ModelViewSet):
    queryset = Project.objects.all()
    serializer_class = ProjectDetailSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_serializer_class(self):
        if self.action == 'list':
            return ProjectListSerializer
        return ProjectDetailSerializer


class AdminGalleryImageViewSet(viewsets.ModelViewSet):
    queryset = GalleryImage.objects.all()
    serializer_class = GalleryImageSerializer
    permission_classes = [permissions.IsAuthenticated]


class AdminTestimonialViewSet(viewsets.ModelViewSet):
    queryset = Testimonial.objects.all()
    serializer_class = TestimonialSerializer
    permission_classes = [permissions.IsAuthenticated]


class AdminContactMessageViewSet(viewsets.ModelViewSet):
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
    permission_classes = [permissions.IsAuthenticated]

    @action(detail=True, methods=['post'])
    def mark_read(self, request, pk=None):
        message = self.get_object()
        message.is_read = True
        message.save()
        return Response({'status': 'marked as read'})


class AdminSiteSettingsViewSet(viewsets.ModelViewSet):
    queryset = SiteSettings.objects.all()
    serializer_class = SiteSettingsSerializer
    permission_classes = [permissions.IsAuthenticated]


from rest_framework.pagination import PageNumberPagination


class StandardPagination(PageNumberPagination):
    page_size = 6
    page_size_query_param = 'page_size'
    max_page_size = 20


class PublicPostViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Post.objects.filter(status='published').order_by('-published_date')
    serializer_class = PostSerializer
    permission_classes = [permissions.AllowAny]
    pagination_class = StandardPagination


class PublicProjectViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Project.objects.all()
    serializer_class = ProjectListSerializer
    permission_classes = [permissions.AllowAny]

    def get_serializer_class(self):
        if self.action == 'retrieve':
            return ProjectDetailSerializer
        return ProjectListSerializer


class PublicGalleryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = GalleryImage.objects.all()
    serializer_class = GalleryImageSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        qs = GalleryImage.objects.all()
        category = self.request.query_params.get('category', None)
        if category:
            qs = qs.filter(category=category)
        return qs


class PublicServiceListView(generics.ListAPIView):
    serializer_class = ServiceSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        return Service.objects.filter(is_active=True).order_by('order')


class PublicTestimonialListView(generics.ListAPIView):
    serializer_class = TestimonialSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        return Testimonial.objects.filter(is_active=True).order_by('order')


class PublicSiteSettingsView(generics.RetrieveAPIView):
    serializer_class = SiteSettingsSerializer
    permission_classes = [permissions.AllowAny]

    def get_object(self):
        return get_site_settings()


class PublicPhotographerView(generics.RetrieveAPIView):
    serializer_class = PhotographerSerializer
    permission_classes = [permissions.AllowAny]

    def get_object(self):
        return Photographer.objects.first()


@api_view(['POST'])
@permission_classes([permissions.AllowAny])
def admin_login(request):
    raw_identifier = (request.data.get('username') or '').strip()
    raw_password = (request.data.get('password') or '').strip()

    user = authenticate(username=raw_identifier, password=raw_password)

    if not user and raw_identifier:
        from django.contrib.auth import get_user_model
        User = get_user_model()
        user_candidate = User.objects.filter(username__iexact=raw_identifier).first()
        if not user_candidate and '@' in raw_identifier:
            user_candidate = User.objects.filter(email__iexact=raw_identifier).first()
        
        if user_candidate and user_candidate.check_password(raw_password):
            user = user_candidate

    if user and user.is_active:
        token, created = Token.objects.get_or_create(user=user)
        return Response({'token': token.key, 'user_id': user.id, 'username': user.username})
    return Response({'error': 'Invalid username or password'}, status=status.HTTP_401_UNAUTHORIZED)


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def admin_stats(request):
    return Response({
        'projects': Project.objects.count(),
        'gallery_images': GalleryImage.objects.count(),
        'services': Service.objects.count(),
        'testimonials': Testimonial.objects.count(),
        'messages': ContactMessage.objects.count(),
        'unread_messages': ContactMessage.objects.filter(is_read=False).count(),
    })
